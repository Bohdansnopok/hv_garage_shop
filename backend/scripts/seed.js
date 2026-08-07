const bcrypt = require("bcryptjs");
const pool = require("../src/config/db");
const { adminEmail, adminPassword } = require("../src/config/env");

const products = [
  ["Автомагнітола Pioneer MVH-S120", "pioneer-mvh-s120", "car-audio", "HV-00001", 3290, 3690, "В наявності", "/images/categories/car-audio.png", "Сучасна автомагнітола з чистим звучанням та зручним керуванням.", { Виробник: "Pioneer", Формат: "1 DIN", Потужність: "4 × 50 Вт" }],
  ["LED лампи H7 Ultra Vision", "led-h7-ultra-vision", "car-lighting", "HV-00002", 1850, null, "В наявності", "/images/categories/car-lighting.png", "Яскраве біле світло та ефективне охолодження для стабільної роботи.", { Цоколь: "H7", Температура: "6000K", Потужність: "65 Вт" }],
  ["Відеореєстратор RoadCam Pro", "roadcam-pro", "dashcams", "HV-00003", 4490, null, "В наявності", "/images/categories/dashcams.png", "Компактний відеореєстратор з якісною нічною зйомкою.", { Роздільність: "2K", "Кут огляду": "150°", "Wi‑Fi": "Так" }],
  ["Камера заднього виду AHD", "rear-camera-ahd", "parking-cameras", "HV-00004", 1290, null, "В наявності", "/images/categories/parking-cameras.png", "Універсальна камера з чітким зображенням і захистом від вологи.", { Стандарт: "AHD", Захист: "IP67", "Кут огляду": "170°" }],
];

async function seed() {
  for (const p of products) await pool.query(`INSERT INTO products (name,slug,category,sku,price,old_price,status,image,description,specs) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) ON CONFLICT (slug) DO NOTHING`, p);
  if (adminEmail && adminPassword) {
    if (adminPassword.length < 8) throw new Error("ADMIN_PASSWORD must contain at least 8 characters");
    const hash = await bcrypt.hash(adminPassword, 12);
    await pool.query(`INSERT INTO users (name,email,password_hash,role) VALUES ('Адміністратор',$1,$2,'admin') ON CONFLICT ((LOWER(email))) DO UPDATE SET password_hash=EXCLUDED.password_hash, role='admin', updated_at=NOW()`, [adminEmail.toLowerCase(), hash]);
    console.log(`Admin ready: ${adminEmail}`);
  } else console.log("Products seeded. Set ADMIN_EMAIL and ADMIN_PASSWORD to create an admin.");
}
seed().then(() => pool.end()).catch(async e => { console.error(e); await pool.end(); process.exit(1); });
