# Invitación «Despedida a Quinto» · I.E. N.° 159

## Cómo cambiar cosas (sin tocar código)
Todo está en **`datos.js`**: textos, fecha, hora, lugar, promociones y nombres de las fotos.

- **Poner una foto que faltaba** (por ejemplo, 5.° A):
  1. Copia la foto a la carpeta `img/`, por ejemplo `img/5a-suhani.jpg`.
  2. En `datos.js`, en la línea de 5.° «A», cambia `foto: ""` por `foto: "img/5a-suhani.jpg"`.
- **Cambiar la promoción de un salón:** edita `promocion:` en su línea. El orden de la lista es el orden en que aparecen.
- **Música:** `youtubeId` es el video de YouTube; `inicio` y `fin` son los segundos que suenan (ahora 0:11 a 2:16). Las 7 caras se reparten ese tiempo.

## Cómo se usa
- Al abrir el enlace aparece «Tienes una invitación» → botón **Abrir invitación** (hace falta tocarlo para que el celular deje sonar la música).
- Las caras pasan solas como historias de Instagram. Tocar a la derecha = siguiente, a la izquierda = anterior; también se puede deslizar.
- Para revisar una cara suelta: `index.html?cara=3`.

## Archivos
- `decor/`: fondos y adornos (generados aparte, sin texto).
- `img/insignia.png`: insignia recortada del banner del colegio.
- `og.jpg`: imagen que se ve al compartir el enlace por WhatsApp (sin fotos de alumnos).
