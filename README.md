# ¡Qué Merengón! · Sitio web interactivo

Identidad visual y sitio web interactivo para **¡Qué Merengón!** (Manizales, Colombia). *Capas de felicidad.*

Boceto web inspirado en el flujo interactivo de MotionSites *Stride*, adaptado 100 % a la marca:

1. **Hero carrusel en arco** (`#sabores`): 5 sabores estrella con cambio circular de color desde el centro, arrastre con mouse/touch, flechas ← →, puntos y autoplay que se puede pausar.
2. **Capas de felicidad** (`#capas`): sección fija ligada al scroll con 4 pasos (Suspiro Crocante → Crema y Salsas → Fruta Fresca → Tu Sabor Activo con bola de helado +$4.000) y lluvia de ingredientes al salir.
3. **La carta** (`#carta`): 5 tarjetas estrella con inclinación 3D al hover y pestañas con toda la carta real (merengones, ensaladas, obleas, fresas con crema, malteadas y toppings) en COP.
4. **Arma tu combo de 3** (`#combo`): 3 ranuras con resplandor del último sabor, total en vivo y envío al carrito o directo por WhatsApp.
5. **Carrito lateral** con totales en COP y botón **Enviar pedido por WhatsApp** con el mensaje ya armado.

Sin frameworks: HTML + CSS + JavaScript con [Vite](https://vitejs.dev/).

## Vista previa

| Hero (Frutos Rojos) | Cambio circular (Oreo) |
|---|---|
| ![Hero](previews/01-hero-frutos-rojos.png) | ![Oreo](previews/02-hero-oreo.png) |
| **Capas de felicidad** | **La carta 3D** |
| ![Capas](previews/03-capas-scroll.png) | ![Carta](previews/04-carta-3d.png) |
| **Arma tu combo** | **Móvil** |
| ![Combo](previews/05-combo-builder.png) | <img src="previews/06-mobile-hero.png" width="260" /> |

La carta oficial en PDF está en `brand/Carta-Oficial-Que-Merengon.pdf` y el manual de identidad en `brand/Manual-Identidad-Que-Merengon.pdf`.

## Uso local

```bash
git clone https://github.com/RogerC17/que-merengon-web.git
cd que-merengon-web
npm install
npm run dev          # desarrollo en http://localhost:5173
npm run build        # genera dist/
npm run preview      # sirve dist/ en http://localhost:4173
```

`vite.config.js` usa `base: "./"`, así que la carpeta `dist/` funciona en cualquier hosting estático (GitHub Pages, Netlify, Vercel, cPanel…).

## Configurar WhatsApp

En `src/data.js` cambia `WHATSAPP_NUMBER` por el número del local en formato internacional sin `+` ni espacios (ej. `"573001234567"`). Mientras esté vacío, el enlace abre WhatsApp para que la persona elija el chat.

## Estructura

```
index.html            · estructura de las 4 secciones, nav y carrito
src/main.js           · interacciones (arco, revelado circular, scroll, tilt 3D, combo, carrito)
src/data.js           · carta real con precios en COP
src/style.css         · estilos del sitio
src/tokens.css        · design tokens oficiales de la marca
public/images/        · fotos de estudio (.jpg) y recortes con transparencia (.webp)
brand/                · manual de identidad, DESIGN.md, tokens, menú y recortes PNG
```

## Marca

Vainilla `#F9F2E2` · Ciruela `#53283C` · Arequipe `#CE7436` · Suspiro `#FCDDA6` · Rubor `#EFA9B8` · Menta `#AED6C5`
Tipografías: **Fraunces** (display) + **Nunito** (texto e interfaz).

© 2026 ¡Qué Merengón! · Manizales, Colombia
