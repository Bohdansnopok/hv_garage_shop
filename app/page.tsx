import {
  ArrowRight,
  BadgeCheck,
  Check,
  Headphones,
  Instagram,
  Menu,
  PackageCheck,
  Phone,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tags,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Logo } from "@/components/logo";

const categories = [
  { name: "Автозвук", code: "01", icon: "◖))" },
  { name: "Автосвітло", code: "02", icon: "◉" },
  { name: "Відеореєстратори", code: "03", icon: "▣" },
  { name: "Камери паркування", code: "04", icon: "◍" },
  { name: "Мультимедіа", code: "05", icon: "▶" },
  { name: "Паркувальні радари", code: "06", icon: ")))" },
  { name: "Штатні головні пристрої", code: "07", icon: "▤" },
];

const products = [
  { name: "Автомагнітола Pioneer MVH-S120", price: "3 290 ₴", tag: "Хіт" },
  { name: "LED лампи H7 Ultra Vision", price: "1 850 ₴", tag: "Новинка" },
  { name: "Відеореєстратор RoadCam Pro", price: "4 490 ₴", tag: "" },
  { name: "Камера заднього виду AHD", price: "1 290 ₴", tag: "" },
];

const benefits = [
  { label: "Гарантія", text: "На весь асортимент", icon: ShieldCheck },
  { label: "Відправка по Україні", text: "Швидко та надійно", icon: Truck },
  { label: "Якісний товар", text: "Перевірені бренди", icon: BadgeCheck },
  { label: "Допомога у підборі", text: "Професійна консультація", icon: Headphones },
  { label: "Доступні ціни", text: "Чесна вартість", icon: Tags },
];

function PlaceholderVisual({ label }: { label: string }) {
  return (
    <div className="image-placeholder relative flex h-full min-h-44 items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-hero-grid bg-[size:34px_34px] opacity-30" />
      <div className="relative flex size-24 items-center justify-center rounded-full border border-white/10 bg-black/20">
        <Sparkles className="size-8 text-white/20" />
      </div>
      <span className="absolute bottom-4 right-4 text-[10px] font-bold uppercase tracking-[0.22em] text-white/20">
        {label}
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909]">
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#090909]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-[1440px] items-center gap-5 px-4 sm:px-6 lg:px-10">
          <a href="#" className="shrink-0">
            <Logo />
          </a>

          <nav className="ml-6 hidden items-center gap-7 lg:flex">
            <a className="text-sm font-medium text-white transition-colors hover:text-primary" href="#catalog">
              Каталог
            </a>
            <a className="text-sm font-medium text-zinc-400 transition-colors hover:text-white" href="#about">
              Про нас
            </a>
            <a className="text-sm font-medium text-zinc-400 transition-colors hover:text-white" href="#contacts">
              Контакти
            </a>
          </nav>

          <div className="relative ml-auto hidden max-w-sm flex-1 md:block">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
            <div className="h-10 rounded-md border border-white/10 bg-white/[0.04] pl-10 pr-4 text-sm leading-10 text-zinc-500">
              Пошук товарів
            </div>
          </div>

          <div className="hidden items-center gap-1 xl:flex">
            <Button variant="ghost" size="icon" aria-label="Telegram">
              <Send className="size-[18px]" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Instagram">
              <Instagram className="size-[18px]" />
            </Button>
            <a className="ml-2 text-sm font-semibold text-zinc-200" href="tel:+380965821735">
              +38 096 582 17 35
            </a>
          </div>

          <Button variant="outline" size="icon" aria-label="Кошик">
            <ShoppingBag className="size-[18px]" />
          </Button>
          <Button className="md:hidden" variant="ghost" size="icon" aria-label="Меню">
            <Menu className="size-5" />
          </Button>
        </div>
      </header>

      <section className="relative border-b border-white/[0.07]">
        <div className="absolute inset-0 bg-hero-grid bg-[size:64px_64px] opacity-40" />
        <div className="absolute left-0 top-0 h-full w-2/3 bg-[radial-gradient(ellipse_at_25%_55%,rgba(225,29,72,.12),transparent_52%)]" />
        <div className="relative mx-auto grid min-h-[620px] max-w-[1440px] items-center px-4 py-20 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-10 lg:py-24">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-rose-300">
              <span className="size-1.5 rounded-full bg-primary" />
              Автотовари, яким довіряють
            </div>
            <h1 className="text-5xl font-extrabold leading-[.98] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl xl:text-[86px]">
              Все для
              <br />
              вашого <span className="text-primary">авто</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
              Професійне обладнання та аксесуари, що роблять кожну поїздку
              комфортнішою, безпечнішою та яскравішою.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href="#catalog">
                  Перейти до каталогу <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#contacts">Зв&apos;язатися</a>
              </Button>
            </div>
          </div>

          <div className="relative mt-14 h-[300px] lg:mt-0 lg:h-[500px]">
            <div className="absolute inset-0 lg:left-10">
              <div className="image-placeholder relative h-full overflow-hidden rounded-2xl border border-white/10">
                <div className="absolute inset-0 bg-hero-grid bg-[size:44px_44px] opacity-30" />
                <div className="absolute inset-x-[8%] bottom-[16%] h-[38%] rounded-[50%_55%_18%_22%] border border-white/20 bg-gradient-to-b from-zinc-600/40 to-black shadow-[0_30px_60px_rgba(0,0,0,.8)]">
                  <div className="absolute -bottom-7 left-[12%] size-20 rounded-full border-[13px] border-zinc-800 bg-zinc-950 shadow-inner sm:size-24" />
                  <div className="absolute -bottom-7 right-[12%] size-20 rounded-full border-[13px] border-zinc-800 bg-zinc-950 shadow-inner sm:size-24" />
                  <div className="absolute left-[11%] top-[16%] h-[4px] w-16 bg-primary shadow-[0_0_18px_#e11d48]" />
                  <div className="absolute right-[11%] top-[16%] h-[4px] w-16 bg-primary shadow-[0_0_18px_#e11d48]" />
                </div>
                <span className="absolute right-6 top-6 text-[10px] font-bold uppercase tracking-[.24em] text-white/25">
                  Hero image placeholder
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="catalog" className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-primary">Асортимент</p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Категорії товарів</h2>
          </div>
          <span className="hidden text-sm text-zinc-500 sm:block">7 напрямків</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Card
              key={category.name}
              className={`group relative min-h-[260px] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-primary/50 ${
                index === 0 || index === 4 ? "lg:col-span-2" : ""
              }`}
            >
              <PlaceholderVisual label={`Category ${category.code}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
              <span className="absolute right-5 top-5 font-mono text-xs text-white/30">{category.code}</span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                <div>
                  <div className="mb-3 text-2xl font-black tracking-widest text-primary/80">{category.icon}</div>
                  <h3 className="max-w-[260px] text-xl font-bold leading-tight">{category.name}</h3>
                </div>
                <span className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-black/30 transition-colors group-hover:border-primary group-hover:bg-primary">
                  <ArrowRight className="size-4" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-[#0c0c0c]">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mb-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-primary">Вибір клієнтів</p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Популярні товари</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {products.map((product, index) => (
              <Card key={product.name} className="group overflow-hidden">
                <div className="relative h-60 overflow-hidden">
                  <PlaceholderVisual label={`Product 0${index + 1}`} />
                  {product.tag && (
                    <span className="absolute left-4 top-4 rounded bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      {product.tag}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="mb-3 flex items-center gap-2 text-xs font-medium text-emerald-400">
                    <Check className="size-3.5" /> В наявності
                  </div>
                  <h3 className="min-h-12 font-semibold leading-6 text-zinc-100">{product.name}</h3>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-xl font-extrabold">{product.price}</span>
                    <Button variant="outline" size="default">Детальніше</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10">
        <div className="grid divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-card md:grid-cols-3 md:divide-x md:divide-y-0 xl:grid-cols-5">
          {benefits.map(({ label, text, icon: Icon }) => (
            <div key={label} className="flex items-center gap-4 p-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="text-sm font-bold">{label}</h3>
                <p className="mt-1 text-xs text-zinc-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-10 lg:pb-28">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-card px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
          <div className="absolute right-0 top-0 size-80 translate-x-1/3 -translate-y-1/3 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:items-start">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-primary">Про магазин</p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ваш надійний партнер у світі авто</h2>
            </div>
            <div>
              <p className="text-lg leading-8 text-zinc-300">
                HV Garage Shop — магазин автомобільних товарів. У нас можна придбати
                автозвук, мультимедіа, автосвітло, камери, паркувальні системи та
                інші аксесуари для автомобіля.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-zinc-400">
                {["Експертний підбір", "Перевірена якість", "Підтримка клієнтів"].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <Check className="size-4 text-primary" /> {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer id="contacts" className="border-t border-white/[0.08] bg-[#070707]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-500">
              Все необхідне для комфорту, безпеки та технологічності вашого автомобіля.
            </p>
          </div>
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-zinc-500">Навігація</h3>
            <div className="flex flex-col gap-3 text-sm">
              <a className="text-zinc-300 hover:text-primary" href="#catalog">Каталог</a>
              <a className="text-zinc-300 hover:text-primary" href="#about">Про нас</a>
              <a className="text-zinc-300 hover:text-primary" href="#contacts">Контакти</a>
            </div>
          </div>
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-zinc-500">Контакти</h3>
            <div className="flex flex-col gap-3 text-sm">
              <a className="flex items-center gap-2.5 text-zinc-300 hover:text-primary" href="tel:+380965821735">
                <Phone className="size-4" /> +380 96 582 17 35
              </a>
              <a className="flex items-center gap-2.5 text-zinc-300 hover:text-primary" href="#">
                <Send className="size-4" /> @snophikj_w
              </a>
              <a className="flex items-center gap-2.5 text-zinc-300 hover:text-primary" href="#">
                <Instagram className="size-4" /> @bogdan_snopok
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/[0.06]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 py-5 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
            <span>© 2026 HV Garage Shop</span>
            <span>Автотовари з характером</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
