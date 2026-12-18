# AMDA — Landing Page SuperCalm (Pago Contra Entrega Venezuela)

Página de aterrizaje estática (`HTML + CSS + JS` sin frameworks ni compilación) optimizada para **Meta Ads → WhatsApp** en Venezuela, diseñada para publicarse gratis en **GitHub + Cloudflare Pages**.

---

## 1. Cómo editar sobres, precios o tu Meta Pixel ID (`app.js`)

Abre el archivo `app.js` y edita el bloque superior `AMDA_CONFIG`:

- **Cantidad exacta de sobres (`servingsPerPack`):**
  Verifica en tu ficha de Dropanas (`ID 21377`) si cada bolsa/caja trae `20` o `10` sobres y cambia ese número en una sola línea:
  ```js
  servingsPerPack: 20,
  ```
- **Precios y promociones (`offers`):**
  Puedes ajustar `price`, `compareAt`, `title` o `savings` para `pack1`, `pack2` y `pack3`.
- **Meta Pixel ID (`metaPixelId`):**
  Cuando crees tu Píxel en Meta Business Manager, pega su ID numérico dentro de las comillas:
  ```js
  metaPixelId: '123456789012345',
  ```
  El sitio disparará automáticamente `PageView`, `ViewContent`, `InitiateCheckout` (al empezar a llenar el formulario) y `Lead` + `Purchase` (al confirmar el pedido hacia WhatsApp).

---

## 2. Cómo agregar las fotos reales descargadas de Dropanas (`ID 21377`)

1. Descarga de Dropanas las fotos reales del empaque/producto (las que mejor muestren el paquete y los sobres) y guárdalas dentro de la carpeta `assets/` con nombres simples, por ejemplo:
   - `assets/producto-real-1.jpg`
   - `assets/producto-real-2.jpg`
2. Abre `index.html`, busca el bloque `<div class="gallery-thumbs" ...>` y agrega botones nuevos copiando uno existente:
   ```html
   <button
     type="button"
     class="gallery-thumb"
     data-src="assets/producto-real-1.jpg"
     data-alt="Empaque original SuperCalm Fresas con Crema"
     aria-pressed="false"
   >
     <img src="assets/producto-real-1.jpg" alt="" />
     <span>Empaque original</span>
   </button>
   ```
   *(Tip: En `styles.css`, `.gallery-thumbs` usa 2 columnas por fila; si agregas 2 fotos reales tendrás una cuadrícula de 2×2 muy limpia).*

---

## 3. Cómo subirla a GitHub y publicarla gratis en Cloudflare Pages

### Paso A: Subir la carpeta a GitHub
1. Entra a [github.com](https://github.com) y crea un repositorio nuevo (por ejemplo `amda-supercalm`, público o privado).
2. Sube todo el contenido de la carpeta `amda-supercalm` (`index.html`, `styles.css`, `app.js`, `README.md` y la carpeta `assets/` completa con sus imágenes).
   - *Si lo subes desde la web de GitHub con "Add file → Upload files", recuerda arrastrar la carpeta `assets` para que mantenga la ruta `assets/hero-drink.png` y `assets/ritual-evening.png`.*

### Paso B: Publicar en Cloudflare Pages (Dash)
1. Entra al panel de **Cloudflare** → menú izquierdo **Workers & Pages** → **Create** → pestaña **Pages** → **Connect to Git**.
2. Autoriza tu cuenta de GitHub y selecciona el repositorio `amda-supercalm`.
3. En la pantalla de configuración (**Build settings**):
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(déjalo vacío)*
   - **Build output directory:** `/` *(o déjalo vacío / `.`)*
4. Haz clic en **Save and Deploy**. En menos de 1 minuto Cloudflare te dará tu enlace público `https://amda-supercalm.pages.dev` con certificado SSL listo para usar en tus anuncios de Meta Ads.
