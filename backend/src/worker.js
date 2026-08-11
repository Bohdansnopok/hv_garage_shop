const encoder = new TextEncoder();
const jsonHeaders = { "Content-Type": "application/json; charset=utf-8" };

class HttpError extends Error {
  constructor(status, message, details) { super(message); this.status = status; this.details = details; }
}

const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), { status, headers: { ...jsonHeaders, ...headers } });
const data = (value, status = 200) => json({ data: value }, status);
const now = () => new Date().toISOString();
const base64url = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
const decode64 = value => Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  const allowed = [env.FRONTEND_URL, "http://localhost:3000", "http://127.0.0.1:3000"].filter(Boolean);
  return {
    "Access-Control-Allow-Origin": allowed.includes(origin) ? origin : (env.FRONTEND_URL || allowed[0]),
    "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

async function body(request) {
  try { return await request.json(); } catch { throw new HttpError(400, "Request body must be valid JSON"); }
}

async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  // Cloudflare Web Crypto currently caps PBKDF2 at 100,000 iterations.
  const hash = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 100000 }, key, 256);
  return `pbkdf2$100000$${base64url(salt)}$${base64url(hash)}`;
}

async function verifyPassword(password, stored) {
  const [kind, iterations, salt, expected] = String(stored).split("$");
  if (kind !== "pbkdf2" || !iterations || !salt || !expected) return false;
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const actual = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: decode64(salt), iterations: Number(iterations) }, key, 256));
  const target = decode64(expected);
  if (actual.length !== target.length) return false;
  let difference = 0; for (let i = 0; i < actual.length; i++) difference |= actual[i] ^ target[i];
  return difference === 0;
}

async function jwtKey(secret) { return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]); }
async function createToken(user, env) {
  if (!env.JWT_SECRET) throw new HttpError(503, "JWT_SECRET is not configured");
  const header = base64url(encoder.encode(JSON.stringify({ alg: "HS256", typ: "JWT" })));
  const payload = base64url(encoder.encode(JSON.stringify({ sub: String(user.id), email: user.email, role: user.role, exp: Math.floor(Date.now() / 1000) + 604800 })));
  const signature = await crypto.subtle.sign("HMAC", await jwtKey(env.JWT_SECRET), encoder.encode(`${header}.${payload}`));
  return `${header}.${payload}.${base64url(signature)}`;
}
async function readToken(request, env) {
  const authorization = request.headers.get("Authorization") || "";
  if (!authorization.startsWith("Bearer ")) throw new HttpError(401, "Authentication required");
  const token = authorization.slice(7), parts = token.split(".");
  if (parts.length !== 3 || !env.JWT_SECRET) throw new HttpError(401, "Invalid or expired token");
  const valid = await crypto.subtle.verify("HMAC", await jwtKey(env.JWT_SECRET), decode64(parts[2]), encoder.encode(`${parts[0]}.${parts[1]}`));
  if (!valid) throw new HttpError(401, "Invalid or expired token");
  let payload; try { payload = JSON.parse(new TextDecoder().decode(decode64(parts[1]))); } catch { throw new HttpError(401, "Invalid or expired token"); }
  if (!payload.exp || payload.exp < Date.now() / 1000) throw new HttpError(401, "Invalid or expired token");
  const user = await env.DB.prepare("SELECT id,email,role FROM users WHERE id=?").bind(payload.sub).first();
  if (!user) throw new HttpError(401, "Invalid or expired token");
  return user;
}
async function admin(request, env) { const user = await readToken(request, env); if (user.role !== "admin") throw new HttpError(403, "Insufficient permissions"); return user; }

async function rateLimit(request, env, scope, maximum, windowSeconds) {
  const ip = request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() || "local";
  const key = `${scope}:${ip}`, current = Math.floor(Date.now() / 1000), reset = current + windowSeconds;
  await env.DB.prepare(`INSERT INTO rate_limits(key,attempts,reset_at) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN reset_at<=? THEN 1 ELSE attempts+1 END,reset_at=CASE WHEN reset_at<=? THEN ? ELSE reset_at END`).bind(key,reset,current,current,reset).run();
  const record = await env.DB.prepare("SELECT attempts,reset_at FROM rate_limits WHERE key=?").bind(key).first();
  if (Number(record.attempts) > maximum) throw new HttpError(429, "Too many attempts, please try again later");
}

const userShape = row => row && ({ id: row.id, name: row.name, email: row.email, role: row.role, createdAt: row.createdAt ?? row.created_at });
const productShape = row => row && ({ id: row.id, name: row.name, slug: row.slug, category: row.category, sku: row.sku, price: Number(row.price), oldPrice: row.oldPrice == null ? null : Number(row.oldPrice), status: row.status, image: row.image, description: row.description, specs: typeof row.specs === "string" ? JSON.parse(row.specs || "{}") : row.specs, createdAt: row.createdAt, updatedAt: row.updatedAt });
const orderShape = row => row && ({ id: row.id, number: row.number, status: row.status, paymentStatus: row.paymentStatus, customer: JSON.parse(row.customer), shipping: JSON.parse(row.shipping), items: JSON.parse(row.items), subtotal: Number(row.subtotal), total: Number(row.total), monoInvoiceId: row.monoInvoiceId, paymentUrl: row.paymentUrl, createdAt: row.createdAt, updatedAt: row.updatedAt });

const productSelect = `id,name,slug,category,sku,price,old_price AS oldPrice,status,image,description,specs,created_at AS createdAt,updated_at AS updatedAt`;
const orderSelect = `id,number,status,payment_status AS paymentStatus,customer,shipping,items,subtotal,total,mono_invoice_id AS monoInvoiceId,mono_page_url AS paymentUrl,created_at AS createdAt,updated_at AS updatedAt`;

function validateCredentials(input, registration = false) {
  const name = String(input?.name || "").trim(), email = String(input?.email || "").trim().toLowerCase(), password = String(input?.password || "");
  if (registration && (name.length < 2 || name.length > 120)) throw new HttpError(400, "Name must contain 2 to 120 characters");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, "Invalid email");
  if (password.length < 8 || password.length > 72) throw new HttpError(400, "Password must contain 8 to 72 characters");
  return { name, email, password };
}

async function register(request, env) {
  const input = validateCredentials(await body(request), true);
  if (await env.DB.prepare("SELECT id FROM users WHERE email=? COLLATE NOCASE").bind(input.email).first()) throw new HttpError(409, "User with this email already exists");
  const result = await env.DB.prepare("INSERT INTO users(name,email,password_hash) VALUES(?,?,?)").bind(input.name, input.email, await hashPassword(input.password)).run();
  const user = userShape(await env.DB.prepare("SELECT id,name,email,role,created_at AS createdAt FROM users WHERE id=?").bind(result.meta.last_row_id).first());
  return data({ user, token: await createToken(user, env) }, 201);
}

async function login(request, env) {
  const input = validateCredentials(await body(request));
  let row = await env.DB.prepare("SELECT id,name,email,role,password_hash,created_at AS createdAt FROM users WHERE email=? COLLATE NOCASE").bind(input.email).first();
  if (!row && env.ADMIN_EMAIL?.toLowerCase() === input.email && env.ADMIN_PASSWORD === input.password) {
    const result = await env.DB.prepare("INSERT INTO users(name,email,password_hash,role) VALUES('Адміністратор',?,?,'admin')").bind(input.email, await hashPassword(input.password)).run();
    row = await env.DB.prepare("SELECT id,name,email,role,password_hash,created_at AS createdAt FROM users WHERE id=?").bind(result.meta.last_row_id).first();
  }
  if (!row || !(await verifyPassword(input.password, row.password_hash))) throw new HttpError(401, "Invalid email or password");
  const user = userShape(row); return data({ user, token: await createToken(user, env) });
}

async function authRoutes(request, env, pathname) {
  if (pathname === "/api/auth/register" && request.method === "POST") { await rateLimit(request,env,"register",10,900); return register(request, env); }
  if (pathname === "/api/auth/login" && request.method === "POST") { await rateLimit(request,env,"login",20,900); return login(request, env); }
  if (pathname === "/api/auth/me" && request.method === "GET") { const actor = await readToken(request, env); return data(userShape(await env.DB.prepare("SELECT id,name,email,role,created_at AS createdAt FROM users WHERE id=?").bind(actor.id).first())); }
  if (pathname === "/api/auth/users" && request.method === "GET") { await admin(request, env); const rows = await env.DB.prepare("SELECT id,name,email,role,created_at AS createdAt FROM users ORDER BY CASE role WHEN 'admin' THEN 0 ELSE 1 END,created_at DESC").all(); return data(rows.results.map(userShape)); }
  if (pathname === "/api/auth/admins" && request.method === "POST") {
    await admin(request, env); const input = await body(request); const email = String(input.email || "").trim().toLowerCase(), password = String(input.password || ""), name = String(input.name || "").trim() || "Адміністратор";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, "Вкажіть коректний email");
    let existing = await env.DB.prepare("SELECT id FROM users WHERE email=? COLLATE NOCASE").bind(email).first();
    if (existing) await env.DB.prepare("UPDATE users SET role='admin',updated_at=? WHERE id=?").bind(now(), existing.id).run();
    else { if (password.length < 8 || password.length > 72) throw new HttpError(404, "Користувача не знайдено. Вкажіть пароль від 8 символів"); const result = await env.DB.prepare("INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,'admin')").bind(name, email, await hashPassword(password)).run(); existing = { id: result.meta.last_row_id }; }
    return data(userShape(await env.DB.prepare("SELECT id,name,email,role,created_at AS createdAt FROM users WHERE id=?").bind(existing.id).first()), 201);
  }
  const revoke = pathname.match(/^\/api\/auth\/admins\/(\d+)$/);
  if (revoke && request.method === "DELETE") {
    const actor = await admin(request, env), id = Number(revoke[1]); if (id === Number(actor.id)) throw new HttpError(400, "Не можна забрати роль у власного облікового запису");
    const count = await env.DB.prepare("SELECT COUNT(*) AS count FROM users WHERE role='admin'").first(); if (Number(count.count) <= 1) throw new HttpError(400, "У системі має залишитися хоча б один адміністратор");
    const found = await env.DB.prepare("SELECT id FROM users WHERE id=? AND role='admin'").bind(id).first(); if (!found) throw new HttpError(404, "Адміністратора не знайдено");
    await env.DB.prepare("UPDATE users SET role='customer',updated_at=? WHERE id=?").bind(now(), id).run(); return data(userShape(await env.DB.prepare("SELECT id,name,email,role,created_at AS createdAt FROM users WHERE id=?").bind(id).first()));
  }
}

function validateProduct(input, partial = false) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new HttpError(400, "Request body must be a JSON object");
  const allowed = ["name","slug","category","sku","price","oldPrice","status","image","description","specs"], unknown = Object.keys(input).filter(k => !allowed.includes(k));
  if (unknown.length) throw new HttpError(400, "Unknown fields", unknown);
  if (!partial) { const missing = ["name","slug","category","price","status","image","description"].filter(k => input[k] === undefined || input[k] === ""); if (missing.length) throw new HttpError(400, "Required fields are missing", missing); }
  if (input.slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.slug)) throw new HttpError(400, "Slug must contain lowercase Latin letters, numbers, and hyphens");
  const result = {};
  for (const field of allowed) if (input[field] !== undefined) result[field] = input[field];
  for (const field of ["name","slug","category","sku","status","image","description"]) if (result[field] != null) result[field] = String(result[field]).trim();
  if (result.sku === "") result.sku = null;
  for (const field of ["price","oldPrice"]) if (result[field] != null) { result[field] = Number(result[field]); if (!Number.isFinite(result[field]) || result[field] < 0) throw new HttpError(400, `${field} must be a non-negative number`); }
  if (result.specs !== undefined && (!result.specs || Array.isArray(result.specs) || typeof result.specs !== "object")) throw new HttpError(400, "specs must be an object");
  return result;
}

async function productRoutes(request, env, url) {
  const path = url.pathname;
  if (path === "/api/products" && request.method === "GET") {
    const clauses = [], values = [], q = url.searchParams.get("q")?.trim(), category = url.searchParams.get("category"), status = url.searchParams.get("status"), min = url.searchParams.get("minPrice"), max = url.searchParams.get("maxPrice");
    if (q) { clauses.push("(LOWER(name) LIKE LOWER(?) OR LOWER(COALESCE(sku,'')) LIKE LOWER(?))"); values.push(`%${q}%`, `%${q}%`); }
    if (category) { clauses.push("category=?"); values.push(category); } if (status) { clauses.push("status=?"); values.push(status); }
    for (const [value, op, label] of [[min, ">=", "minPrice"], [max, "<=", "maxPrice"]]) if (value !== null && value !== "") { const number = Number(value); if (!Number.isFinite(number) || number < 0) throw new HttpError(400, `${label} must be a non-negative number`); clauses.push(`price ${op} ?`); values.push(number); }
    const order = { newest:"created_at DESC", price_asc:"price ASC,name ASC", price_desc:"price DESC,name ASC", name:"name ASC" }[url.searchParams.get("sort") || "newest"]; if (!order) throw new HttpError(400, "Invalid sort value");
    const statement = env.DB.prepare(`SELECT ${productSelect} FROM products ${clauses.length ? `WHERE ${clauses.join(" AND ")}` : ""} ORDER BY ${order}`).bind(...values); const rows = await statement.all(); return data(rows.results.map(productShape));
  }
  if (path === "/api/products/stats" && request.method === "GET") { await admin(request, env); const row = await env.DB.prepare("SELECT COUNT(*) AS totalProducts,COUNT(DISTINCT category) AS totalCategories,SUM(CASE WHEN status='В наявності' THEN 1 ELSE 0 END) AS inStock,ROUND(COALESCE(AVG(price),0),2) AS averagePrice,COALESCE(SUM(price),0) AS catalogValue FROM products").first(); return data(Object.fromEntries(Object.entries(row).map(([k,v]) => [k, Number(v)]))); }
  const slugMatch = path.match(/^\/api\/products\/slug\/([^/]+)$/); if (slugMatch && request.method === "GET") { const row = await env.DB.prepare(`SELECT ${productSelect} FROM products WHERE slug=?`).bind(decodeURIComponent(slugMatch[1])).first(); if (!row) throw new HttpError(404,"Product not found"); return data(productShape(row)); }
  const idMatch = path.match(/^\/api\/products\/(\d+)$/); if (!idMatch) return;
  const id = Number(idMatch[1]);
  if (request.method === "GET") { const row = await env.DB.prepare(`SELECT ${productSelect} FROM products WHERE id=?`).bind(id).first(); if (!row) throw new HttpError(404,"Product not found"); return data(productShape(row)); }
  if (request.method === "POST") return;
  await admin(request, env);
  if (request.method === "PATCH") {
    const previous = await env.DB.prepare("SELECT image FROM products WHERE id=?").bind(id).first(); if (!previous) throw new HttpError(404,"Product not found");
    const input = validateProduct(await body(request), true), mapping = { oldPrice:"old_price" }, fields = Object.keys(input); if (!fields.length) return data(productShape(await env.DB.prepare(`SELECT ${productSelect} FROM products WHERE id=?`).bind(id).first()));
    const values = fields.map(field => field === "specs" ? JSON.stringify(input[field]) : input[field]); values.push(now(), id);
    const result = await env.DB.prepare(`UPDATE products SET ${fields.map(f => `${mapping[f] || f}=?`).join(",")},updated_at=? WHERE id=?`).bind(...values).run(); if (!result.meta.changes) throw new HttpError(404,"Product not found");
    if (input.image !== undefined && input.image !== previous.image) { const oldKey=r2Key(previous.image); if(oldKey) await env.PRODUCT_IMAGES.delete(oldKey); }
    return data(productShape(await env.DB.prepare(`SELECT ${productSelect} FROM products WHERE id=?`).bind(id).first()));
  }
  if (request.method === "DELETE") { const row = await env.DB.prepare("SELECT image FROM products WHERE id=?").bind(id).first(); if (!row) throw new HttpError(404,"Product not found"); await env.DB.prepare("DELETE FROM products WHERE id=?").bind(id).run(); const key = r2Key(row.image); if (key) await env.PRODUCT_IMAGES.delete(key); return new Response(null,{status:204}); }
}

async function createProduct(request, env) {
  await admin(request, env); const input = validateProduct(await body(request));
  const result = await env.DB.prepare("INSERT INTO products(name,slug,category,sku,price,old_price,status,image,description,specs) VALUES(?,?,?,?,?,?,?,?,?,?)").bind(input.name,input.slug,input.category,input.sku ?? null,input.price,input.oldPrice ?? null,input.status,input.image,input.description,JSON.stringify(input.specs || {})).run();
  return data(productShape(await env.DB.prepare(`SELECT ${productSelect} FROM products WHERE id=?`).bind(result.meta.last_row_id).first()),201);
}

const r2Key = image => { try { const path = new URL(image).pathname; return path.startsWith("/uploads/") ? decodeURIComponent(path.slice(9)) : null; } catch { return String(image || "").startsWith("/uploads/") ? decodeURIComponent(String(image).slice(9)) : null; } };
async function uploadRoutes(request, env, url) {
  if (url.pathname === "/api/uploads/image" && request.method === "POST") {
    await admin(request, env); const form = await request.formData(), file = form.get("image"); if (!(file instanceof File)) throw new HttpError(400,"Оберіть файл зображення");
    const allowed = { "image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/gif":"gif" }; if (!allowed[file.type]) throw new HttpError(415,"Підтримуються лише JPG, PNG, WEBP або GIF"); if (file.size > 5*1024*1024) throw new HttpError(413,"Зображення має бути не більше 5 МБ");
    const key = `${new Date().toISOString().slice(0,7)}/${crypto.randomUUID()}.${allowed[file.type]}`; await env.PRODUCT_IMAGES.put(key,await file.arrayBuffer(),{metadata:{contentType:file.type}}); return data({url:`${url.origin}/uploads/${key}`},201);
  }
  const match = url.pathname.match(/^\/uploads\/(.+)$/); if (match && request.method === "GET") { const object = await env.PRODUCT_IMAGES.getWithMetadata(decodeURIComponent(match[1]),"arrayBuffer"); if (!object.value) throw new HttpError(404,"Image not found"); const headers = new Headers({"Content-Type":object.metadata?.contentType||"application/octet-stream","Cache-Control":"public, max-age=31536000, immutable"}); return new Response(object.value,{headers}); }
}

async function novaRequest(env, method, props) {
  if (!env.NOVA_POSHTA_API_KEY) throw new HttpError(503,"Нова пошта ще не налаштована");
  const response = await fetch("https://api.novaposhta.ua/v2.0/json/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({apiKey:env.NOVA_POSHTA_API_KEY,modelName:"Address",calledMethod:method,methodProperties:props})}); if (!response.ok) throw new HttpError(502,"Сервіс Нової пошти тимчасово недоступний"); const result = await response.json(); if (!result.success) throw new HttpError(502,result.errors?.[0] || "Помилка Нової пошти"); return result.data;
}
async function deliveryRoutes(request,env,url) {
  await rateLimit(request,env,"delivery",60,60);
  if (url.pathname === "/api/delivery/cities") { const q=(url.searchParams.get("q")||"").trim(); if(q.length<2) throw new HttpError(400,"Введіть щонайменше 2 символи"); const rows=await novaRequest(env,"getCities",{FindByString:q,Limit:30,Page:1}); return data(rows.map(x=>({ref:x.Ref,name:x.Description,area:x.AreaDescription,type:x.SettlementTypeDescription}))); }
  if (url.pathname === "/api/delivery/warehouses") { const cityRef=url.searchParams.get("cityRef")||""; if(!cityRef) throw new HttpError(400,"Оберіть місто"); const rows=await novaRequest(env,"getWarehouses",{CityRef:cityRef,FindByString:url.searchParams.get("q")||"",Limit:100,Page:1,Language:"UA"}); return data(rows.map(x=>({ref:x.Ref,number:x.Number,name:x.Description,address:x.ShortAddress||x.Description}))); }
}

function validateOrder(input) {
  const customer={name:String(input?.customer?.name||"").trim(),phone:String(input?.customer?.phone||"").trim(),email:String(input?.customer?.email||"").trim().toLowerCase(),comment:String(input?.customer?.comment||"").trim()}, shipping={cityRef:String(input?.shipping?.cityRef||""),city:String(input?.shipping?.city||"").trim(),warehouseRef:String(input?.shipping?.warehouseRef||""),warehouse:String(input?.shipping?.warehouse||"").trim()};
  if(customer.name.length<2||customer.name.length>100) throw new HttpError(400,"Вкажіть ім’я отримувача"); if(!/^\+?[0-9\s()\-]{9,20}$/.test(customer.phone)) throw new HttpError(400,"Вкажіть коректний телефон"); if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) throw new HttpError(400,"Вкажіть коректний email"); if(customer.comment.length>1000) throw new HttpError(400,"Коментар надто довгий"); if(!shipping.cityRef||!shipping.city||!shipping.warehouseRef||!shipping.warehouse) throw new HttpError(400,"Оберіть місто та відділення Нової пошти"); if(!Array.isArray(input?.items)||!input.items.length||input.items.length>50) throw new HttpError(400,"Кошик порожній"); const items=input.items.map(x=>({productId:Number(x.productId),quantity:Number(x.quantity)})); if(items.some(x=>!Number.isInteger(x.productId)||x.productId<1||!Number.isInteger(x.quantity)||x.quantity<1||x.quantity>20)) throw new HttpError(400,"Некоректна кількість товару"); return {customer,shipping,items};
}
async function monoRequest(env,path,options={}) { if(!env.MONO_TOKEN) throw new HttpError(503,"Онлайн-оплата ще не налаштована"); const response=await fetch(`https://api.monobank.ua${path}`,{...options,headers:{"Content-Type":"application/json","X-Token":env.MONO_TOKEN,...options.headers}}); const result=await response.json().catch(()=>({})); if(!response.ok) throw new HttpError(502,result.errText||result.errorDescription||"Monobank тимчасово недоступний"); return result; }
async function createInvoice(env,order,apiOrigin) { return monoRequest(env,"/api/merchant/invoice/create",{method:"POST",body:JSON.stringify({amount:Math.round(order.total*100),ccy:980,redirectUrl:`${env.FRONTEND_URL}/checkout/success?order=${encodeURIComponent(order.number)}`,webHookUrl:`${apiOrigin}/api/orders/payment/webhook`,validity:3600,paymentType:"debit",merchantPaymInfo:{reference:order.number,destination:`Замовлення ${order.number}`,customerEmails:[order.customer.email],basketOrder:order.items.map(x=>({name:x.name.slice(0,255),qty:x.quantity,sum:Math.round(x.price*100),total:Math.round(x.total*100),unit:"шт.",code:x.sku||String(x.productId)}))}})}); }

function pemBytes(pem) { return Uint8Array.from(atob(pem.replace(/-----[^-]+-----/g,"").replace(/\s/g,"")),c=>c.charCodeAt(0)); }
function derToRaw(signature,size=32) { const bytes=new Uint8Array(signature); if(bytes[0]!==0x30) return bytes; let p=2;if(bytes[1]&0x80)p=2+(bytes[1]&0x7f);if(bytes[p++]!==2)return bytes;let rl=bytes[p++],r=bytes.slice(p,p+rl);p+=rl;if(bytes[p++]!==2)return bytes;let sl=bytes[p++],s=bytes.slice(p,p+sl);while(r.length>size&&r[0]===0)r=r.slice(1);while(s.length>size&&s[0]===0)s=s.slice(1);const raw=new Uint8Array(size*2);raw.set(r,size-r.length);raw.set(s,size*2-s.length);return raw; }
async function verifyWebhook(env,raw,signature) { if(!signature)return false; const result=await monoRequest(env,"/api/merchant/pubkey"),key=await crypto.subtle.importKey("spki",pemBytes(result.key),{name:"ECDSA",namedCurve:"P-256"},false,["verify"]); return crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"},key,derToRaw(decode64(signature)),raw); }

async function orderRoutes(request,env,url) {
  if(url.pathname==="/api/orders"&&request.method==="POST") { await rateLimit(request,env,"orders",10,900); if(!env.MONO_TOKEN||!env.FRONTEND_URL) throw new HttpError(503,"Онлайн-оплата ще не налаштована"); const input=validateOrder(await body(request)),ids=[...new Set(input.items.map(x=>x.productId))]; const placeholders=ids.map(()=>"?").join(","),rows=(await env.DB.prepare(`SELECT id,name,slug,sku,price,image,status FROM products WHERE id IN (${placeholders})`).bind(...ids).all()).results; if(rows.length!==ids.length)throw new HttpError(400,"Один із товарів більше не доступний"); const map=new Map(rows.map(x=>[Number(x.id),x])),items=input.items.map(x=>{const p=map.get(x.productId);if(p.status==="Немає в наявності")throw new HttpError(400,`Товар «${p.name}» відсутній`);return{productId:x.productId,name:p.name,slug:p.slug,sku:p.sku,image:p.image,price:Number(p.price),quantity:x.quantity,total:Number(p.price)*x.quantity}}),subtotal=items.reduce((s,x)=>s+x.total,0),number=`HV-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0,4).toUpperCase()}`;
    const inserted=await env.DB.prepare("INSERT INTO orders(number,customer,shipping,items,subtotal,total) VALUES(?,?,?,?,?,?)").bind(number,JSON.stringify(input.customer),JSON.stringify(input.shipping),JSON.stringify(items),subtotal,subtotal).run(),id=inserted.meta.last_row_id; let order=orderShape(await env.DB.prepare(`SELECT ${orderSelect} FROM orders WHERE id=?`).bind(id).first());
    try { const invoice=await createInvoice(env,order,url.origin); await env.DB.prepare("UPDATE orders SET mono_invoice_id=?,mono_page_url=?,payment_status='processing',updated_at=? WHERE id=?").bind(invoice.invoiceId,invoice.pageUrl,now(),id).run(); order=orderShape(await env.DB.prepare(`SELECT ${orderSelect} FROM orders WHERE id=?`).bind(id).first()); return data(order,201); } catch(error) { await env.DB.prepare("UPDATE orders SET payment_status='failed',updated_at=? WHERE id=?").bind(now(),id).run(); throw error; }
  }
  if(url.pathname==="/api/orders"&&request.method==="GET") { await admin(request,env); const rows=await env.DB.prepare(`SELECT ${orderSelect} FROM orders ORDER BY created_at DESC LIMIT 500`).all(); return data(rows.results.map(orderShape)); }
  const status=url.pathname.match(/^\/api\/orders\/status\/([^/]+)$/); if(status&&request.method==="GET") { const row=await env.DB.prepare("SELECT number,status,payment_status AS paymentStatus,total,created_at AS createdAt FROM orders WHERE number=?").bind(decodeURIComponent(status[1])).first(); if(!row)throw new HttpError(404,"Замовлення не знайдено"); return data({...row,total:Number(row.total)}); }
  const update=url.pathname.match(/^\/api\/orders\/(\d+)\/status$/); if(update&&request.method==="PATCH") { await admin(request,env); const input=await body(request),allowed=["new","confirmed","processing","shipped","completed","cancelled"]; if(!allowed.includes(input.status))throw new HttpError(400,"Некоректний статус"); const result=await env.DB.prepare("UPDATE orders SET status=?,updated_at=? WHERE id=?").bind(input.status,now(),Number(update[1])).run();if(!result.meta.changes)throw new HttpError(404,"Замовлення не знайдено");return data(orderShape(await env.DB.prepare(`SELECT ${orderSelect} FROM orders WHERE id=?`).bind(Number(update[1])).first())); }
  if(url.pathname==="/api/orders/payment/webhook"&&request.method==="POST") { const raw=await request.arrayBuffer(); if(!(await verifyWebhook(env,raw,request.headers.get("X-Sign"))))throw new HttpError(401,"Invalid webhook signature"); const input=JSON.parse(new TextDecoder().decode(raw)),mapping={created:"processing",processing:"processing",hold:"processing",success:"paid",failure:"failed",reversed:"refunded",expired:"expired"}; if(mapping[input.status])await env.DB.prepare("UPDATE orders SET payment_status=?,updated_at=? WHERE mono_invoice_id=?").bind(mapping[input.status],now(),input.invoiceId).run();return new Response(null,{status:200}); }
}

async function route(request,env) {
  const url=new URL(request.url),path=url.pathname;
  if(request.method==="OPTIONS")return new Response(null,{status:204});
  if(path==="/health")return json({status:"ok",platform:"cloudflare"});
  if(path.startsWith("/uploads/")||path==="/api/uploads/image")return uploadRoutes(request,env,url);
  if(path.startsWith("/api/auth/"))return (await authRoutes(request,env,path)) || (()=>{throw new HttpError(404,"Route not found")})();
  if(path==="/api/products"&&request.method==="POST")return createProduct(request,env);
  if(path.startsWith("/api/products"))return (await productRoutes(request,env,url)) || (()=>{throw new HttpError(404,"Route not found")})();
  if(path.startsWith("/api/delivery/"))return (await deliveryRoutes(request,env,url)) || (()=>{throw new HttpError(404,"Route not found")})();
  if(path.startsWith("/api/orders"))return (await orderRoutes(request,env,url)) || (()=>{throw new HttpError(404,"Route not found")})();
  throw new HttpError(404,"Route not found");
}

export default {
  async fetch(request,env) {
    const cors=corsHeaders(request,env);
    try { const response=await route(request,env); const headers=new Headers(response.headers); for(const [key,value] of Object.entries(cors))headers.set(key,value); headers.set("X-Content-Type-Options","nosniff"); headers.set("Referrer-Policy","strict-origin-when-cross-origin"); return new Response(response.body,{status:response.status,statusText:response.statusText,headers}); }
    catch(error) { const status=error.status||((error.message||"").includes("UNIQUE constraint failed")?409:500); if(status>=500&&!error.status)console.error(error); return json({error:status>=500&&!error.status?"Internal server error":error.message,...(error.details?{details:error.details}:{})},status,{...cors}); }
  }
};

export { validateProduct, validateOrder, productShape, orderShape };
