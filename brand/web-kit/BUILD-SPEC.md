# ¡Qué Merengón! — Especificación técnica de construcción web

> Cómo convertir `DESIGN.md` en un sitio real, rápido y fácil de mantener.
> Versión 1.0 · diciembre 2026 · Leer junto a `DESIGN.md`, `design-tokens.css`, `tokens.json` y `menu-data.json`.

---

## 1. Objetivo y alcance (v1)

- **Una landing de una sola página** (móvil primero) que dé antojo y lleve a **pedir por WhatsApp**.
- Catálogo alimentado desde `menu-data.json` (sin base de datos en v1).
- SEO local para **Manizales** y ficha de negocio enlazada.
- Fuera de alcance v1: pagos en línea, cuentas de usuario, panel admin. (v2 posible: CMS liviano o Supabase para editar menú y precios.)

**Datos pendientes del local antes de publicar:** número de WhatsApp, dirección exacta, horarios, precios de los sabores marcados como «Por definir», ingredientes de Mixto/Brownie Fresa/Brownie Mix/Especial, fotos reales y redes sociales.

---

## 2. Stack recomendado

| Opción | Cuándo elegirla | Paquetes |
|---|---|---|
| **A · Next.js 15+ (App Router) + TypeScript + Tailwind CSS v4** *(recomendada)* | Mejor SEO local (metadata, JSON-LD, imágenes optimizadas), despliegue en Vercel | `next`, `react`, `tailwindcss`, `motion`, `clsx`, `zod` |
| B · Vite + React + TypeScript + Tailwind CSS v4 | Sitio 100% estático, hosting en cualquier CDN | `vite`, `react`, `tailwindcss`, `motion`, `react-helmet-async`, `vite-imagetools` |

Comunes: **Motion** (ex Framer Motion) para el indicador de chips y el drawer; **Vaul** opcional para el bottom sheet móvil; íconos **Phosphor** o **Lucide** en trazo 1.75 redondeado; fuentes con `next/font/google` o `@fontsource-variable/fraunces` + `@fontsource-variable/nunito`.

---

## 3. Estructura de carpetas (Opción A)

```
que-merengon-web/
├─ app/
│  ├─ layout.tsx            # fuentes, metadata global, JSON-LD LocalBusiness
│  ├─ page.tsx              # ensambla las secciones
│  ├─ sitemap.ts · robots.ts
│  └─ opengraph-image.tsx   # OG 1200×630 con sublogo + frase
├─ components/
│  ├─ layout/   Navbar.tsx · Footer.tsx · MobileOrderBar.tsx
│  ├─ sections/ Hero.tsx · Catalog.tsx · BuildYourCraving.tsx · Story.tsx · FindUs.tsx
│  ├─ menu/     CategoryChips.tsx · FlavorCard.tsx · Price.tsx
│  ├─ brand/    Sublogo.tsx · WaveDivider.tsx · ScallopBadge.tsx · Exclaim.tsx
│  └─ ui/       Button.tsx · Sheet.tsx
├─ content/
│  └─ menu-data.json        # ← copiar desde web-kit/
├─ lib/
│  ├─ menu.ts               # tipos + validación zod + helpers de precio
│  └─ whatsapp.ts           # constructor del enlace wa.me
├─ public/
│  ├─ brand/  sistema-logos.jpg · mundo-de-marca.jpg · fachada-letrero-3d.jpg
│  ├─ svg/    wave-divider.svg · pattern-capas.svg
│  └─ photos/ (fotos reales AVIF/WebP)
├─ styles/
│  ├─ design-tokens.css     # ← copiar desde web-kit/
│  └─ globals.css           # @import "tailwindcss"; @import "./design-tokens.css"; @theme {…}
└─ DESIGN.md                # ← copiar desde web-kit/ (las skills lo leen)
```

---

## 4. Integración de tokens con Tailwind v4

```css
/* styles/globals.css */
@import "tailwindcss";
@import "./design-tokens.css";

@theme inline {
  --color-canvas: var(--bg-canvas);
  --color-surface: var(--bg-surface);
  --color-sunken: var(--bg-sunken);
  --color-inverse: var(--bg-inverse);
  --color-ink: var(--text-primary);
  --color-ink-muted: var(--text-secondary);
  --color-accent: var(--accent-primary);
  --color-accent-hover: var(--accent-hover);
  --color-accent-ink: var(--text-accent);
  --color-suspiro: var(--qm-suspiro);
  --color-rubor: var(--qm-rubor);
  --color-menta: var(--qm-menta);
  --font-display: var(--font-display);
  --font-body: var(--font-body);
  --radius-card: var(--radius-lg);
  --shadow-warm: var(--shadow-md);
  --ease-out-qm: var(--ease-out);
}
```

Fuentes con `next/font` (evita CLS):

```ts
// app/layout.tsx
import { Fraunces, Nunito } from "next/font/google";
const fraunces = Fraunces({ subsets: ["latin"], weight: ["700", "800"], axes: ["SOFT", "opsz"], variable: "--font-fraunces", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], weight: ["500", "600", "800"], variable: "--font-nunito", display: "swap" });
// En design-tokens.css: --font-display: var(--font-fraunces), Georgia, serif;
```

> Nota: `next/font` no permite mezclar `weight` fijo con `axes`; si da error, usa la fuente variable (`weight` omitido) + `axes: ["SOFT","opsz"]`.

---

## 5. Datos del menú

```ts
// lib/menu.ts
import { z } from "zod";
import raw from "@/content/menu-data.json";

const Item = z.object({
  id: z.string(), name: z.string(),
  ingredients: z.array(z.string()).nullable(),
  ingredientsNote: z.string().nullable(),
  priceCop: z.number().int().positive().nullable(),
  priceLabel: z.string(), priceConfirmed: z.boolean(), tags: z.array(z.string()),
});
const Category = z.object({
  id: z.string(), name: z.string(), description: z.string().nullable(),
  accent: z.enum(["arequipe", "menta", "rubor", "suspiro"]), items: z.array(Item),
});
export const menu = z.object({ brand: z.any(), categories: z.array(Category) }).passthrough().parse(raw);

export const formatCop = (n: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n).replace(/\s/g, "");
// → "$14.000". Si priceCop es null, mostrar item.priceLabel ("Por definir"). NUNCA calcular ni estimar precios.
```

---

## 6. Pedido por WhatsApp (mensaje prellenado)

```ts
// lib/whatsapp.ts
type Line = { name: string; fruit?: string; qty: number; priceCop: number | null };

export function buildWhatsAppUrl(phone: string, lines: Line[], note?: string) {
  const items = lines.map(l =>
    `• ${l.qty} × Merengón ${l.name}${l.fruit ? ` (${l.fruit})` : ""}` +
    (l.priceCop ? ` — ${formatCop(l.priceCop * l.qty)}` : " — precio por confirmar"));
  const text = [
    "¡Hola, Qué Merengón! 🍓 Quiero hacer un pedido:",
    ...items,
    note ? `Nota: ${note}` : null,
    "¿Me confirman disponibilidad y el total? ¡Gracias!",
  ].filter(Boolean).join("\n");
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
```

- `phone` desde `menu-data.json → brand.whatsapp` (formato `57XXXXXXXXXX`). Mientras sea `null`, el botón muestra «Próximamente» y no se renderiza el enlace.
- Abrir con `<a href target="_blank" rel="noopener">` (no `window.open` en un efecto).
- No sumar totales cuando algún ítem tenga precio `null`: el mensaje pide confirmación del total.
- Medir clics: evento `whatsapp_click` con `{ section, itemId }` (Vercel Analytics / Plausible, sin cookies).

---

## 7. SEO local (Manizales)

- `<title>`: «¡Qué Merengón! · Merengones artesanales en Manizales».
- `meta description`: «La marca más antojable de Manizales. Merengones con capas de suspiro, crema y fruta fresca. Pide por WhatsApp.»
- `lang="es-CO"`, `og:locale = es_CO`, OG image 1200×630.
- **JSON-LD** `Bakery` (subtipo de `LocalBusiness`) en `layout.tsx` con `name`, `address` (`addressLocality: "Manizales"`, `addressRegion: "Caldas"`, `addressCountry: "CO"`), `geo`, `openingHoursSpecification`, `telephone`, `servesCuisine: "Postres colombianos"`, `priceRange` y `hasMenu`. **Solo incluir campos con dato real**; omitir los que estén en `null`.
- H1 único con la frase de marca; H2 por sección con palabras clave naturales («Sabores de merengón», «Encuéntranos en Manizales»).
- Crear/optimizar la **Ficha de Google Business Profile** y enlazarla desde «Cómo llegar».
- `sitemap.xml`, `robots.txt`, URL canónica, imágenes con `alt` en español.

---

## 8. Componentes clave (contratos)

| Componente | Props / comportamiento |
|---|---|
| `Navbar` | Sublogo + firma; cambia a fondo Vainilla 92% + blur tras 24 px de scroll (IntersectionObserver, no `scroll` listener). |
| `Hero` | `<Image priority fetchPriority="high" sizes="(min-width: 1024px) 50vw, 100vw">`; CTA primario WhatsApp + secundario ancla `#sabores`. |
| `CategoryChips` | `role="tablist"`, flechas ←/→, indicador deslizante (`motion.div layoutId`). Filtra sin recargar; actualiza `?categoria=` con `history.replaceState`. |
| `FlavorCard` | Foto 4:5 con `aspect-ratio` reservado, nombre, ingredientes, `Price`, botón «Lo quiero». |
| `Price` | `priceCop` → `formatCop`; `null` → «Por definir» (Nunito 600, Ciruela-muted). |
| `BuildYourCraving` | Escritorio: panel lateral sticky. Móvil: bottom sheet (Vaul) `--ease-drawer` 500 ms. Estado en `useReducer`. |
| `MobileOrderBar` | `< 768px`, fija abajo con `env(safe-area-inset-bottom)`; se oculta cuando `Footer` entra al viewport. |
| `WaveDivider` | Inline SVG de `public/svg/wave-divider.svg`, `aria-hidden`, `preserveAspectRatio="none"`, alto 56–96 px. |
| `Exclaim` | Envuelve una frase con `¡` y `!` en Arequipe: `<Exclaim>Capas de felicidad</Exclaim>`. |

---

## 9. Checklist de calidad (definición de «terminado»)

**Accesibilidad**
- [ ] Contraste AA en todo el texto (ver tabla en DESIGN.md §1.2).
- [ ] Navegable con teclado; `:focus-visible` con anillo Arequipe de 3 px.
- [ ] Chips como `tablist` accesible; drawer con trampa de foco y cierre con Esc.
- [ ] `alt` descriptivo en todas las fotos; SVG decorativos con `aria-hidden`.
- [ ] `prefers-reduced-motion` respetado; nada parpadea.

**Rendimiento / CLS**
- [ ] LCP < 2,5 s en 4G (imagen del hero AVIF ≤ 180 KB, `priority`).
- [ ] CLS < 0,05: `width/height` o `aspect-ratio` en todas las imágenes; fuentes con `next/font` o fallbacks con `size-adjust`.
- [ ] INP < 200 ms; JS inicial < 120 KB gzip; mapa cargado bajo demanda.
- [ ] Lighthouse móvil ≥ 95 en Performance, Accessibility, Best Practices y SEO.

**Móvil**
- [ ] Probado a 360, 375, 414 y 768 px, iOS Safari y Chrome Android.
- [ ] Objetivos táctiles ≥ 48 px; inputs ≥ 16 px; `100dvh`; safe areas.
- [ ] Sin hover pegado (hover solo con `(hover: hover) and (pointer: fine)`).

**Contenido**
- [ ] Cero precios o datos inventados; «Por definir» donde falte.
- [ ] WhatsApp probado en celular real: el mensaje llega bien formateado.

---

## 10. Cómo usar las skills instaladas durante el desarrollo

Copia `DESIGN.md` a la raíz del repo: las skills lo usan como fuente de verdad. Pídelo en el chat del agente de código así:

| Skill | Cuándo | Cómo invocarla (ejemplo de prompt) |
|---|---|---|
| **`superpowers`** (`brainstorming` → `writing-plans` → `executing-plans` / `subagent-driven-development`, `test-driven-development`, `verification-before-completion`) | Al iniciar y en cada bloque grande | «Usa brainstorming y luego writing-plans para construir la landing de ¡Qué Merengón! siguiendo DESIGN.md y BUILD-SPEC.md. Ejecuta el plan por tareas y verifica antes de dar por terminado.» |
| **`design-taste-frontend`** | Al diseñar o revisar cada sección | «Con design-taste-frontend, construye el Hero según DESIGN.md §3. Nada de plantilla genérica de IA; composición editorial asimétrica, foto real protagonista.» |
| **`emil-design-eng`** | Al pulir interacciones (chips, botón, drawer, tarjetas) | «Revisa con emil-design-eng las animaciones de CategoryChips y el bottom sheet: curvas de tokens, < 300 ms, interrumpibles, prefers-reduced-motion.» |
| **`mobile-native`** | Antes de cada entrega | «Aplica mobile-native a toda la landing: safe areas, 100dvh, tap highlight, hover pegado, inputs 16 px.» |
| **`ponytail`** | En todo el código | «Modo ponytail: el cambio más pequeño que resuelva la tarea; sin abstracciones de más.» Al final: «/ponytail-review del PR». |
| `fix-layout-shift` · `review-animations` · `break-ui` | QA final | «Busca layout shift en la home», «Rompe FlavorCard con nombres largos y precios null». |

**Flujo recomendado**
1. `brainstorming` (confirmar alcance y datos pendientes) → `writing-plans`.
2. Andamiaje + tokens + fuentes (`ponytail`).
3. Secciones en orden: Navbar → Hero → Catálogo → Arma tu antojo → Historia → Encuéntranos → Footer → barra móvil (`design-taste-frontend`).
4. Movimiento y microinteracciones (`emil-design-eng`), móvil (`mobile-native`).
5. QA: `fix-layout-shift`, `break-ui`, Lighthouse, `verification-before-completion`, `/ponytail-review`.
6. Deploy (Vercel) + dominio + Google Business Profile.
