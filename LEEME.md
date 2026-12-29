# El cuento de la princesa que cumple 22 ♡

1. Pon tu canción en `media/musica.mp3` (o cambia el nombre en `js/datos.js`, línea `musica:`).
2. Edita TODO en `js/datos.js`: textos, las 22 razones, el álbum, la clave (`""` = sin clave).
3. Stickers propios: deja tus PNG/JPG en `media/stickers/` y cambia el nombre en `STICKERS` de datos.js. Si un archivo no existe, simplemente no se muestra.
4. Crea un repositorio NUEVO en GitHub y sube TODO el contenido de esta carpeta (no la carpeta dentro de otra). Settings > Pages > Branch main / root.
5. Cada vez que cambies css/js, sube el número ?v=1 en index.html.
Prueba local: `py -m http.server 8000` y abre http://localhost:8000/?prueba=1 (entra sin clave).

## Cambios v2
- Ahora es un LIBRO: se pasa de página con las flechas, los puntitos o deslizando (8 páginas).
- Solo 3 videos (edita VIDEOS en js/datos.js; usa los nombres de media/videos).
- Ocupa todo el ancho de la pantalla en PC y se adapta al celular.
