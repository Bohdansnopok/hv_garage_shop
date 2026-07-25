export type Category = {
  name: string;
  slug: string;
  image: string;
  description: string;
};

export type Product = {
  name: string;
  slug: string;
  category: string;
  price: string;
  oldPrice?: string;
  status: string;
  image: string;
  description: string;
  specs: Record<string, string>;
};

export const categories: Category[] = [
  { name: "Автозвук", slug: "car-audio", image: "/images/categories/car-audio.png", description: "Акустика, сабвуфери, підсилювачі та монтажні комплекти." },
  { name: "Автосвітло", slug: "car-lighting", image: "/images/categories/car-lighting.png", description: "LED-лампи, лінзи та додаткове світло для вашого авто." },
  { name: "Відеореєстратори", slug: "dashcams", image: "/images/categories/dashcams.png", description: "Надійна відеофіксація кожної поїздки." },
  { name: "Камери паркування", slug: "parking-cameras", image: "/images/categories/parking-cameras.png", description: "Камери заднього, переднього та кругового огляду." },
  { name: "Мультимедіа", slug: "multimedia", image: "/images/categories/multimedia.png", description: "Сучасні мультимедійні системи, CarPlay та Android Auto." },
  { name: "Паркувальні радари", slug: "parking-sensors", image: "/images/categories/parking-sensors.png", description: "Системи безпечного й точного паркування." },
  { name: "Штатні головні пристрої", slug: "head-units", image: "/images/categories/head-units.png", description: "Мультимедіа з точною інтеграцією під конкретну модель авто." },
];

export const products: Product[] = [
  {
    name: "Автомагнітола Pioneer MVH-S120",
    slug: "pioneer-mvh-s120",
    category: "car-audio",
    price: "3 290 ₴",
    oldPrice: "3 690 ₴",
    status: "В наявності",
    image: "/images/categories/car-audio.png",
    description: "Сучасна автомагнітола з чистим звучанням, зручним керуванням та підтримкою основних аудіоформатів.",
    specs: { Виробник: "Pioneer", Формат: "1 DIN", Потужність: "4 × 50 Вт", Гарантія: "12 місяців" },
  },
  {
    name: "LED лампи H7 Ultra Vision",
    slug: "led-h7-ultra-vision",
    category: "car-lighting",
    price: "1 850 ₴",
    status: "В наявності",
    image: "/images/categories/car-lighting.png",
    description: "Яскраве біле світло, чітка світлотіньова межа та ефективне охолодження для стабільної роботи.",
    specs: { Цоколь: "H7", Температура: "6000K", Потужність: "65 Вт", Гарантія: "12 місяців" },
  },
  {
    name: "Відеореєстратор RoadCam Pro",
    slug: "roadcam-pro",
    category: "dashcams",
    price: "4 490 ₴",
    status: "В наявності",
    image: "/images/categories/dashcams.png",
    description: "Компактний відеореєстратор з якісною нічною зйомкою та широким кутом огляду.",
    specs: { Роздільність: "2K", "Кут огляду": "150°", "Wi‑Fi": "Так", Гарантія: "12 місяців" },
  },
  {
    name: "Камера заднього виду AHD",
    slug: "rear-camera-ahd",
    category: "parking-cameras",
    price: "1 290 ₴",
    status: "В наявності",
    image: "/images/categories/parking-cameras.png",
    description: "Універсальна камера з чітким зображенням, захистом від вологи та зручними паркувальними лініями.",
    specs: { Стандарт: "AHD", Захист: "IP67", "Кут огляду": "170°", Живлення: "12 В" },
  },
];

export const getCategory = (slug: string) =>
  categories.find((category) => category.slug === slug);

export const getProduct = (slug: string) =>
  products.find((product) => product.slug === slug);
