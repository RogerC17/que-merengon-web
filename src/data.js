// ¡Qué Merengón! · Datos de la carta real (dic 2026). Precios en COP.

// Número de WhatsApp del local en formato internacional sin "+" (ej. "573001234567").
// Mientras esté vacío, el enlace abre WhatsApp para que la persona elija el chat.
export const WHATSAPP_NUMBER = "";

export const FLAVORS = [
  { id: "frutos-rojos", num: "01", name: "Frutos Rojos", short: "Frutos Rojos", price: 16000,
    ingredients: ["Fresa", "Arándanos", "Cereza"],
    desc: "Suspiro crocante, crema suave y una montaña de fruta roja recién cortada. El clásico que pinta la tarde de rosado.",
    bg: "#DF7E96", fg: "#2E101D", light: false },
  { id: "oreo-tentacion", num: "02", name: "Oreo Tentación", short: "Oreo", price: 16000,
    ingredients: ["Oreo triturado", "Banano", "Arequipe", "Chips de chocolate blanco"],
    desc: "Galleta triturada, banano y arequipe casero entre dos capas de suspiro. Tentación pura, sin culpa.",
    bg: "#C66A2E", fg: "#FFF8EC", light: true },
  { id: "mixto", num: "03", name: "Mixto de la Casa", short: "Mixto", price: 17000,
    ingredients: ["Guanábana", "Durazno", "Banano", "Fresa o mora"],
    desc: "La fruta de la casa en un solo antojo: guanábana, durazno y banano con el toque de fresa o mora.",
    bg: "#7BB8A2", fg: "#163329", light: false },
  { id: "brevas-queso", num: "04", name: "Brevas con Queso", short: "Brevas", price: 17000,
    ingredients: ["Brevas", "Arequipe", "Queso campesino"],
    desc: "Brevas en almíbar, arequipe y queso campesino desmoronado. Sabor de finca caldense en cada capa.",
    bg: "#E7B96E", fg: "#3A1E0E", light: false },
  { id: "brownie-fresa", num: "05", name: "Brownie Fresa", short: "Brownie", price: 18000,
    ingredients: ["Brownie", "Barquillo", "Salsa de chocolate", "Fresas"],
    desc: "Brownie, barquillo crocante, salsa de chocolate y fresas frescas. Para los días que piden más.",
    bg: "#53283C", fg: "#F9F2E2", light: true },
];

export const HELADO_PRICE = 4000;
export const HELADOS = ["Frutos Rojos", "Maracuyá", "Brownie", "Cappuccino"];

export const MENU = [
  { id: "merengones", name: "Merengones", note: "Adición bola de helado +$4.000 · Frutos Rojos, Maracuyá, Brownie o Cappuccino.",
    items: [
      { name: "Una Fruta", desc: "Fresa, guanábana o banano", price: 14000 },
      { name: "Dos Frutas", desc: "Fresa, guanábana, banano o mora", price: 15000 },
      { name: "Durazno", desc: "Durazno en almíbar", price: 15000 },
      { name: "Frutos Rojos", desc: "Fresa, arándanos y cereza", price: 16000, star: "frutos-rojos" },
      { name: "Frutos Amarillos", desc: "Maracuyá, durazno y mango", price: 16000 },
      { name: "Oreo Tentación", desc: "Oreo triturado, banano, arequipe y chips de chocolate blanco", price: 16000, star: "oreo-tentacion" },
      { name: "Brevas con Queso", desc: "Brevas, arequipe y queso", price: 17000, star: "brevas-queso" },
      { name: "Mixto", desc: "Guanábana, durazno, banano, fresa o mora", price: 17000, star: "mixto" },
      { name: "Brownie Fresa", desc: "Brownie, barquillo, salsa de chocolate y fresas", price: 18000, star: "brownie-fresa" },
      { name: "Brownie Mixto", desc: "Brownie, barquillo, guanábana, mora y banano", price: 18000 },
      { name: "Especial", desc: "Zarzamora, fresa, frambuesa y cereza", price: 20000 },
    ] },
  { id: "ensaladas", name: "Ensaladas de Frutas",
    items: [
      { name: "Explosión de Frutas", size: "16 oz", desc: "Papaya, kiwi, banano, durazno, fresa, queso, leche condensada, crema de leche, helado, chantilly y quipitos", price: 18000 },
      { name: "Tradicional", size: "12 oz", desc: "Papaya, banano, uva, mango, durazno, queso, leche condensada, crema de leche y galleta wafer", price: 14000 },
    ] },
  { id: "obleas", name: "Obleas",
    items: [
      { name: "Oblea Especial", desc: "2 tapas de oblea, coco, arequipe, queso costeño, crema chantilly y mermelada", price: 7000 },
      { name: "Oblea Extrema", desc: "2 tapas de oblea, arequipe, queso costeño, crema chantilly, fruta fresca (fresas o duraznos), chips de chocolate, mora o milo", price: 10000 },
    ] },
  { id: "fresas", name: "Fresas con Crema",
    items: [
      { name: "Fresas con Crema Clásica", size: "12 oz", desc: "Fresas frescas, crema de leche y 1 topping a elección", price: 14000 },
      { name: "Fresas con Crema Especial", size: "16 oz", desc: "Fresas frescas, crema de leche y 2 toppings a elección", price: 17000 },
    ] },
  { id: "malteadas", name: "Malteadas", type: "malteadas",
    flavors: [
      { name: "Cappuccino", color: "#A8561F" },
      { name: "Maracuyá", color: "#E7B96E" },
      { name: "Frutos Rojos", color: "#DF7E96" },
      { name: "Brownie", color: "#53283C" },
    ],
    sizes: [ { size: "12 oz", price: 12000 }, { size: "16 oz", price: 16000 } ] },
  { id: "toppings", name: "Toppings", type: "toppings",
    groups: [
      { options: ["Fresa", "Banano"], price: 1000 },
      { options: ["Barquillo", "Quipitos"], price: 1000 },
      { options: ["Brownie", "Chips de chocolate", "Capa de Suspiro", "M&M"], price: 2000 },
      { options: ["Queso"], price: 3000 },
      { options: ["Cereza", "Durazno", "Mango", "Mora", "Guanábana"], price: 3000 },
      { options: ["Helado (bola)"], price: 4000 },
    ] },
];

export const CAPAS = [
  { n: "01", title: "Suspiro Crocante", text: "Dos capas de merengue horneado a fuego lento, de forma artesanal, todos los días. Crujiente por fuera, suave por dentro.", facts: ["2 discos de suspiro", "Horneado artesanal", "Crocante"] },
  { n: "02", title: "Crema y Salsas", text: "Crema de leche, crema vegetal y nuestro arequipe casero. La capa que une todo y hace que cada bocado se derrita.", facts: ["Crema de leche", "Crema vegetal", "Arequipe casero"] },
  { n: "03", title: "Fruta Fresca", text: "Fresas, duraznos, guanábana, banano y mora cortados cada mañana en Manizales. Nada de fruta de ayer.", facts: ["Cortada cada mañana", "Fruta local", "Hecha en Manizales"] },
  { n: "04", title: "Tu Sabor Activo", text: "El sabor que elegiste arriba, listo para pedir. ¿Le ponemos una bola de helado?", facts: [] },
];
