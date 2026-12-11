# ¡Qué Merengón! — Dirección visual y diseño de interfaz

> **La marca más antojable de Manizales.** · *Capas de felicidad.*
> Documento maestro para diseñar y construir la web. Versión 1.0 · diciembre 2026.
> Archivos hermanos: `design-tokens.css`, `tokens.json`, `menu-data.json`, `BUILD-SPEC.md`, `assets/`.

---

## 0. La idea en una frase

La web tiene que **dar antojo en menos de tres segundos** y llevar a la persona a pedir por WhatsApp sin pensarlo. Se siente como entrar al local: cálida, artesanal, expresiva y con mucha fruta. **No infantil** (nada de ojitos kawaii, confeti ni ruido) y **no fría** (nada de minimalismo gris de startup).

**Tres palabras para decidir cualquier duda:** *antojable · artesanal · cálida.*

---

## 1. Sistema visual

### 1.1 Paleta oficial y regla 60-30-10

| Color | HEX | RGB | Rol | Proporción |
|---|---|---|---|---|
| **Vainilla** | `#F9F2E2` | 249, 242, 226 | Fondos limpios y aireados | **60%** |
| **Ciruela** | `#53283C` | 83, 40, 60 | Marca, tipografía principal, contrastes, secciones invertidas | **30%** |
| **Arequipe** | `#CE7436` | 206, 116, 54 | Acentos cálidos, precios, botones, detalles 3D | **10%** |
| **Suspiro** | `#FCDDA6` | 252, 221, 166 | Ondas, sellos, fondos de chips | acento suave |
| **Rubor** | `#EFA9B8` | 239, 169, 184 | Acentos frutales, stickers, fresas | acento suave |
| **Menta** | `#AED6C5` | 174, 214, 197 | Frescura botánica, guiño a la guanábana | acento suave |

Cómo se aplica la regla en una pantalla real:

- **60 Vainilla:** el lienzo de toda la página. La comida resalta sobre crema, no sobre blanco puro ni gris.
- **30 Ciruela:** titulares, texto, navbar al hacer scroll, una sección invertida (Historia o Footer) y el sublogo.
- **10 Arequipe:** solo lo que se toca o se compra: botón «Pide por WhatsApp», precios, chip activo, subrayados de enlaces.
- Suspiro, Rubor y Menta se usan **como frutas en el merengón**: poquitos, en ondas, sellos y etiquetas de categoría. Nunca como fondo de una sección entera de texto largo, salvo Suspiro en bloques cortos.

Tonos de soporte (derivados de la paleta, no son colores nuevos): `crema #FFFBF2` (tarjetas), `vainilla-200 #F3E7CF` (superficie hundida), `ciruela-900 #3A1A29` (texto sobre Arequipe), `ciruela-muted #7A5A66` (texto secundario), `arequipe-700 #A8561F` (precios y enlaces en texto pequeño), `arequipe-400 #D98447` (hover del botón).

### 1.2 Contraste (WCAG 2.2)

| Combinación | Ratio | Uso permitido |
|---|---|---|
| Ciruela sobre Vainilla | **10.84:1** | Todo el texto (AAA) |
| Vainilla sobre Ciruela | **10.84:1** | Texto en secciones invertidas (AAA) |
| Ciruela sobre Suspiro | **9.23:1** | Sellos, chips, notas (AAA) |
| Ciruela sobre Menta | **7.62:1** | Etiquetas de categoría (AAA) |
| Ciruela sobre Rubor | **6.36:1** | Stickers, badges (AA) |
| Ciruela-900 sobre Arequipe | **4.54:1** | Texto del botón primario (AA) |
| Arequipe-700 sobre Vainilla | **4.69:1** | Precios y enlaces pequeños (AA) |
| Ciruela-muted sobre Vainilla | **5.41:1** | Texto secundario (AA) |
| Arequipe sobre Vainilla | 3.05:1 | ⚠️ Solo ≥24 px o ≥18,7 px en negrita, o elementos gráficos |
| Vainilla sobre Arequipe | 3.05:1 | ⚠️ Solo texto grande; preferir Ciruela-900 |

Regla práctica: **el texto siempre es Ciruela o Vainilla.** El Arequipe puro es para fondos de botón, precios grandes, íconos y ondas.

### 1.3 Superficies y profundidad

- **Lienzo:** `--bg-canvas` (Vainilla). Opcional en el hero y en el footer: `.qm-pattern` (ondas de suspiro al 100% sutil).
- **Tarjeta:** `--bg-surface` (Crema) + `--shadow-sm`; en hover `--shadow-md`. Borde `1px var(--border-subtle)`.
- **Sección invertida:** `--bg-inverse` (Ciruela) con texto Vainilla y acentos Suspiro/Arequipe. Máximo **una o dos** por página.
- **Sombras:** siempre en **Ciruela translúcido** (`rgba(83,40,60,…)`), nunca negro ni gris. Se sienten como luz de tarde en el local.
- **Detalle 3D:** `--shadow-3d` (canto Arequipe-700 de 4 px) solo para el CTA principal y sellos; es el eco del letrero corpóreo de la fachada.

### 1.4 Radios, festones y ondas

- Radios: `10 / 16 / 24 / 36 px` y `pill`. Tarjetas de sabor: `24px`. Botones y chips: `pill`. Fotos del hero: `36px`.
- **Borde festoneado** (el sello del sublogo): se usa en **sellos y badges** («¡Nuevo!», «¡Capas de felicidad!»), nunca en tarjetas de contenido. Se dibuja con SVG/`mask`, no con imágenes rasterizadas.
- **Borde ondulado** (`assets/wave-divider.svg`): divide secciones como capas de merengón. Máximo **dos divisores por página** (p. ej. hero → catálogo y historia → footer).
- **Patrón** (`assets/pattern-capas.svg`): tile de 160×80 px, muy sutil. Nunca detrás de texto largo ni detrás de fotos.

---

## 2. Tipografía web

### 2.1 Familias y pesos

| Rol | Familia | Peso | Notas |
|---|---|---|---|
| Display, titulares, firma de marca, precios | **Fraunces** | 700 / 800 | `font-variation-settings: "SOFT" 100, "WONK" 0, "opsz" 144` (cálida y redondeada) |
| Categorías, sabores, botones, eyebrows | **Nunito** | 800 | Categorías en mayúsculas con tracking `0.14em` |
| Ingredientes, descripciones, cuerpo | **Nunito** | 500 / 600 | 500 cuerpo, 600 énfasis |

Carga: Google Fonts con `display=swap` (o `next/font` / `@fontsource-variable`). Precarga solo Fraunces 800 (hero). Define `size-adjust`/fallbacks métricos para evitar CLS (ver BUILD-SPEC.md).

### 2.2 Escala fluida (`clamp()`)

| Token | Valor | Line-height | Tracking | Uso |
|---|---|---|---|---|
| `--fs-display` | `clamp(2.75rem, 1.6rem + 5.2vw, 5.75rem)` | 0.95 | -0.02em | Titular del hero |
| `--fs-h1` | `clamp(2.25rem, 1.5rem + 3.2vw, 4rem)` | 1.08 | -0.01em | Titular de sección principal |
| `--fs-h2` | `clamp(1.75rem, 1.3rem + 1.9vw, 2.75rem)` | 1.08 | -0.01em | Títulos de sección |
| `--fs-h3` | `clamp(1.3rem, 1.1rem + 0.8vw, 1.75rem)` | 1.08 | -0.01em | Subtítulos |
| `--fs-flavor` | `clamp(1.125rem, 1.05rem + 0.35vw, 1.375rem)` | 1.2 | 0 | Nombre del sabor (Nunito 800) |
| `--fs-price` | `clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem)` | 1 | 0 | Precio (Fraunces 800, Arequipe-700, `tabular-nums`) |
| `--fs-body-lg` | `clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)` | 1.55 | 0 | Entradillas |
| `--fs-body` | `1rem` | 1.55 | 0 | Cuerpo |
| `--fs-eyebrow` | `0.8125rem` | 1.2 | 0.14em | Categorías / etiquetas |

Reglas: titulares con `text-wrap: balance`; párrafos con `text-wrap: pretty`; ancho de lectura 45–70 caracteres; nunca texto en Fraunces por debajo de 20 px.

### 2.3 El recurso `¡ … !`

Los signos de exclamación invertidos y de cierre son el gesto expresivo de la marca. Se usan para **enmarcar una frase corta**, no como decoración suelta.

- ✅ `¡Capas de felicidad!` · `¡Pide el tuyo!` · `¡Un antojo irresistible!`
- ✅ Los signos pueden ir en Arequipe y la frase en Ciruela (o al revés en sección invertida).
- ❌ Más de una frase `¡…!` por pantalla. ❌ Signos sueltos gigantes como «patrón». ❌ «!!!».

---

## 3. Arquitectura de la página

Una página principal (landing) con anclas, móvil primero. Cada sección tiene **una sola intención**.

| # | Sección | Intención única | Contenido |
|---|---|---|---|
| 1 | **Navbar compacta** | Orientar y dar acceso al pedido | Sublogo festoneado (40 px) + firma tipográfica · enlaces ancla (Sabores, Historia, Encuéntranos) · botón pill «Pedir». Transparente sobre el hero; al hacer scroll: Vainilla 92% + `backdrop-filter: blur(12px)` + borde sutil. Alto `64px`. |
| 2 | **Hero antojable** | Provocar el antojo y el primer clic | Foto real grande de un merengón (no ilustración) con frutas visibles · titular Fraunces «¡Capas de felicidad!» · bajada «La marca más antojable de Manizales» · CTA primario «Pide por WhatsApp» + secundario «Ver sabores». Sello festoneado «Hecho en Manizales». Termina con `wave-divider.svg`. |
| 3 | **Catálogo por categorías** | Elegir un sabor | Chips de filtro (Merengones · Ensaladas de Frutas · Fresas con Crema · Malteadas) con indicador deslizante · grilla de tarjetas: foto, nombre (Nunito 800), ingredientes (Nunito 500), precio o «Por definir» · botón «Lo quiero» por tarjeta. Datos desde `menu-data.json`. |
| 4 | **Arma tu antojo / Pide por WhatsApp** | Convertir | Selector simple: sabor → fruta (si aplica: fresa, guanábana, banano) → cantidad → nota. Resumen vivo + botón que abre `wa.me` con mensaje prellenado. Si el precio es `null`, el mensaje pide cotización. |
| 5 | **Historia «Capas de felicidad»** | Generar cariño y confianza | Sección invertida Ciruela. Ilustración del merengón capa por capa (suspiro → crema → fruta → suspiro → fruta) con 3–4 frases cortas. Opcional: foto del equipo/local. |
| 6 | **Encuéntranos en Manizales** | Llegar al local | Foto de la fachada con el letrero 3D, dirección, horarios (desde `menu-data.json → brand`), botón «Cómo llegar» (Google Maps) y mapa estático liviano (no iframe pesado en el primer render). |
| 7 | **Footer cálido** | Cerrar con marca | Patrón de capas sutil, logo principal, tagline «Un antojo con mucha alegría», redes, WhatsApp, horario, créditos. |
| — | **Barra flotante móvil** | Pedir desde cualquier punto | Solo < 768 px: barra inferior fija (72 px + `env(safe-area-inset-bottom)`) con «Pide por WhatsApp» y acceso a «Sabores». Aparece después del hero, se oculta cuando el footer es visible. |

### 3.1 Tarjeta de sabor (anatomía)

```
┌───────────────────────────┐  radio 24 · Crema · shadow-sm
│  [foto 4:5, object-cover] │  sticker Rubor opcional: «¡Clásico!»
├───────────────────────────┤
│ MERENGONES        (eyebrow, Arequipe-700)
│ Frutos Rojos      (Nunito 800, fs-flavor, Ciruela)
│ fresa · arándano · cereza  (Nunito 500, Ciruela-muted)
│ Por definir            [ Lo quiero ]  (precio Fraunces 800 / pill)
└───────────────────────────┘
```

- Precio confirmado → `$14.000` en Fraunces 800 Arequipe-700.
- Precio `null` → texto «Por definir» en Nunito 600 Ciruela-muted, **nunca** un número inventado.
- Ingredientes `null` → no mostrar línea (o «Pregúntanos por este sabor»).

---

## 4. Dirección de fotografía

La foto real es la protagonista. Las ilustraciones de marca acompañan; no reemplazan la comida.

**Toma**
- Luz natural lateral de ventana (mañana o tarde), difusa. Nada de flash directo.
- Ángulos: **45°** para el merengón completo (se ven las capas), **cenital** para ensaladas y fresas con crema, **frontal bajo** para malteadas.
- Fondo: superficies cálidas (madera clara, lino crema, papel Vainilla). Props mínimos: cuchara, servilleta Suspiro, fruta suelta.
- Mostrar **textura**: el crujiente del suspiro, el brillo de la fruta, la crema cayendo. Un bocado ya mordido o una cuchara entrando funciona muy bien.
- Fruta fresca siempre perfecta: fresas rojas brillantes, banano sin manchas, guanábana blanca. Se fotografía recién armado.

**Edición**
- Balance cálido (5200–5600 K), blancos ligeramente crema, sombras con tinte Ciruela suave. Saturación natural; nada de HDR ni filtros fríos.
- Un mismo preset para todas las fotos del catálogo. Formato del catálogo **4:5**, hero **4:5 móvil / 16:10 escritorio**.

**Curaduría / prohibido**
- ❌ Fotos de stock genéricas, ❌ fotos con fondo blanco recortado tipo e-commerce, ❌ imágenes generadas por IA presentadas como producto real, ❌ precios dentro de la foto.
- Los mockups de `assets/mundo-de-marca.jpg` son **referencia de estilo**; los precios de la tarjeta «Postres del día» son ilustrativos y **no** se publican.

**Entrega técnica:** AVIF + WebP, `srcset` 480/768/1200/1600, `width`/`height` explícitos, `alt` descriptivo en español («Merengón de frutos rojos con fresa, arándano y cereza»).

---

## 5. Microinteracciones y movimiento

Inspirado en `emil-design-eng` y `mobile-native`: el movimiento existe para **responder a la mano y explicar cambios**, no para lucirse.

### 5.1 Curvas y duraciones

| Token | Valor | Uso |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Por defecto: entradas, hover, presión |
| `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | Algo que se mueve en pantalla (indicador de chips) |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | Hoja inferior «Arma tu antojo» en móvil |
| `--dur-press` | 160 ms | Botón presionado (`scale(0.97–0.98)`) |
| `--dur-fast` | 200 ms | Hover, chips, tooltips |
| `--dur-base` | 260 ms | Cambio de filtro, tarjetas entrando |
| `--dur-drawer` | 500 ms | Drawer/bottom sheet |

### 5.2 Reglas

1. **Nada de interfaz pasa de 300 ms** (salvo drawers). Lo rápido se siente fresco; lo lento, pesado.
2. **Nunca `ease-in`** para entradas. Nunca `linear` salvo progreso.
3. **Nunca aparecer desde `scale(0)`**: entrar desde `scale(0.96)` + `opacity: 0` + `translateY(8px)`.
4. **Transiciones interrumpibles**: usar `transition` de CSS (o springs) para estados que el usuario puede revertir (chips, drawer, acordeón). Las `@keyframes` solo para cosas de una vez.
5. Animar **solo `transform` y `opacity`** (y `background-color` en hover). Nunca `width/height/top/left`.
6. **Feedback de presión** en todo lo tocable: `:active { transform: scale(0.97) }`.
7. **Hover solo con puntero fino:** `@media (hover: hover) and (pointer: fine)`. En móvil no hay estados «pegados».
8. **Stagger** de 40 ms entre tarjetas al filtrar, máximo 6 tarjetas animadas; el resto aparece sin retardo.
9. **Lo que se usa 100 veces al día no se anima** (navegación por teclado, cambio de foco).
10. `prefers-reduced-motion: reduce` → se elimina desplazamiento y escala; se conservan fundidos cortos de opacidad (los tokens ya lo resuelven).

### 5.3 Momentos con encanto (máximo tres)

- **Capas en la Historia:** al entrar al viewport, las capas del merengón se apilan una a una (translateY 12 px → 0, 260 ms, stagger 60 ms). Una sola vez.
- **«¡Agregado!»**: al tocar «Lo quiero», el botón cambia a un check con un pequeño rebote de escala (0.97 → 1) y el contador del CTA flotante sube con un *tick* numérico.
- **Chip activo:** un indicador Arequipe que se desliza entre categorías (`layoutId` en Motion o `transform` calculado).

### 5.4 Móvil nativo

- `100dvh` en lugar de `100vh`; `env(safe-area-inset-*)` en la barra flotante.
- Objetivos táctiles ≥ 48 px; espacios de 8 px entre ellos.
- `-webkit-tap-highlight-color: transparent` + estado `:active` propio.
- `touch-action: manipulation` en botones; inputs a 16 px mínimo (evita zoom en iOS).
- Scroll horizontal de chips con `scroll-snap-type: x mandatory` y bordes con desvanecido.

---

## 6. Reglas anti-slop (`design-taste-frontend`)

**Prohibido**
- ❌ Aspecto genérico de IA: hero centrado con degradado + 3 tarjetas de íconos + testimonios inventados.
- ❌ Degradados morados/azules neón, glassmorphism por todas partes, *glow* de colores, fondos oscuros «tech».
- ❌ Emojis como íconos de sección, ilustraciones 3D genéricas, mascotas con ojitos.
- ❌ Inter/Roboto/Poppins como fuente de marca; texto todo centrado; botones con sombra negra.
- ❌ Testimonios, cifras («+10.000 clientes») o reseñas que no existan. ❌ Precios inventados.
- ❌ Lorem ipsum en producción. ❌ Carruseles automáticos.

**Obligatorio**
- ✅ **Una intención clara por pantalla** y un solo CTA primario visible a la vez.
- ✅ **Móvil primero**: diseñar a 375 px, luego escalar. El 80% del tráfico llegará desde Instagram/WhatsApp en el celular.
- ✅ Composición editorial asimétrica en el hero (texto a un lado, foto grande y recortada al otro), no plantilla centrada.
- ✅ Copys reales en español colombiano, cálidos y cortos («¡Pide el tuyo!», «¿Con qué fruta lo quieres?»).
- ✅ Fotos reales del producto. Si aún no existen, usar el placeholder Suspiro con el ícono `Q!` (nunca stock).
- ✅ Revisar cada pantalla con la pregunta: **¿esto da antojo o solo se ve «bonito»?**

---

## 7. Voz y microcopy

- Tutea, con calidez paisa y sin exagerar: «¿Con qué fruta lo quieres?», «¡Listo! Te esperamos».
- Frases cortas. Verbos de antojo: *pide, antójate, prueba, llévate*.
- Botones: «Pide por WhatsApp», «Lo quiero», «Ver sabores», «Cómo llegar».
- Estados vacíos: «Este sabor se acabó por hoy. ¡Prueba Frutos Rojos!».
- Precio sin confirmar: «Por definir» (catálogo) / «Pregunta el precio» (botón).

---

## 8. Checklist rápido antes de publicar una pantalla

- [ ] ¿60-30-10 respetado? (Vainilla domina, Arequipe solo en lo accionable)
- [ ] ¿Todo el texto es Ciruela o Vainilla con contraste AA?
- [ ] ¿Un solo CTA primario y una sola frase `¡…!`?
- [ ] ¿Fotos reales, cálidas, con `alt` y dimensiones?
- [ ] ¿Ningún precio o dato inventado?
- [ ] ¿Funciona a 375 px con el pulgar?
- [ ] ¿Movimiento < 300 ms, interrumpible y con `prefers-reduced-motion`?
