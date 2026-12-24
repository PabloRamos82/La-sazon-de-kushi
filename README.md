# El Sazón de la Kushi — sitio web

Sitio estático en HTML, CSS y JavaScript, preparado para publicarse en GitHub Pages. No requiere instalación de dependencias ni compilación.

## Vista previa local

Abre `index.html` en tu navegador. Para una vista local más fiel, puedes usar la extensión **Live Server** de Visual Studio Code.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub, por ejemplo `el-sazon-de-la-kushi`.
2. Sube **todo el contenido** de esta carpeta (no solo el `index.html`).
3. En el repositorio entra a **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, guarda.
6. Espera a que GitHub genere el enlace de tu página. Cada cambio que subas a `main` actualizará el sitio.

## Personalizar información

Abre `js/data.js`. Ahí puedes editar:

- `whatsapp`: número con código de país, solo números. México: `52` + número.
- `phone`, `address`, `mapsUrl`, `hours`.
- `socials`: pega las direcciones de tus redes.
- `menus.cenas.dishes` y `menus.mariscos.dishes`: nombre, precio, descripción e imagen de cada platillo.
- `testimonials`: sustituye los ejemplos por reseñas auténticas.
- `gallery`: agrega fotografías o videos.

Los precios y nombres del menú están cargados según las imágenes que compartiste. Revisa especialmente las descripciones antes de publicar.

## Cambiar fotografías

1. Copia tus fotos a `assets/images/`.
2. En `js/data.js`, cambia la propiedad `image` del platillo por ejemplo a `assets/images/mi-hamburguesa.jpg`.
3. Para el banner principal, cambia el `src` de `#heroPhoto` en `index.html`.

Las fotos actuales de platillos son imágenes remotas de muestra. Reemplázalas por fotografías reales de tus productos para que la página represente exactamente lo que sirves. El logotipo y las dos imágenes de tus menús originales sí están incluidos en `assets/images/`.

## Agregar videos a la galería

1. Copia el archivo MP4 a `assets/videos/`.
2. En el arreglo `gallery` de `js/data.js`, agrega un objeto como:

```js
{ type: 'video', src: 'assets/videos/preparacion.mp4', poster: 'assets/images/portada-video.jpg', title: 'Así preparamos nuestros platillos' }
```

Usa videos comprimidos para que la página cargue rápido en celulares.

## Sobre el panel de administración

GitHub Pages sirve archivos estáticos; este proyecto permite editar el contenido modificando `js/data.js` y publicando los cambios en GitHub. No incluye un panel privado con guardado en línea. Para administrar desde el navegador sería necesario conectar un CMS o backend externo.

## Antes de anunciar la página

- Configura WhatsApp, dirección, mapa, horarios y redes en `js/data.js`.
- Sustituye fotos de muestra por fotos reales.
- Cambia las reseñas de demostración por comentarios auténticos o elimina esa sección.
- Prueba el botón de pedido desde un celular.
