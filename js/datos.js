/* =====================================================
   EL CUENTO DE LA PRINCESA QUE CUMPLE 22 · edita aquí
   - Fotos: media/fotos/NNN.jpg (solo el número)
   - Videos: media/videos/vNN.mp4 + media/posters/vNN.jpg
   - Stickers tuyos: pon tus PNG en media/stickers/ y ponles nombre abajo
   - Cuidado con comas , comillas " " y `backticks`
   ===================================================== */
const CONFIG = {
  clave: "030525",            // "" = sin clave
  pista: "Nuestra fecha ♡ (ddmmaa)",
  nombre: "mi princesita 💗",
  edad: 22,
  inicio: "2025-05-03T00:00:00",
  musica: "media/musica.mp3",  // pon aquí tu canción (mp3)
  portada: 78
};

/* Había una vez... (capítulos del cuento) */
const CAPITULOS = [
  { titulo:"Había una vez una fiesta", fecha:"29 de marzo de 2025", foto:150,
    texto:`Había una vez una fiesta, un Mike's y una princesita que no sabía que ya me había robado el corazón.
Esa noche no imaginé que estaba conociendo a la persona que iba a cambiar mi vida por completo 💗 gracias por eso mi amorcito 💗 y permitirme conocer cada parte de ti
te amo mucho mi amorcito 💗 eres la mejor novia del mundoooooooooooooo 💗` },
  { titulo:"Y el príncipe se animó", fecha:"3 de mayo de 2025", foto:101,
    texto:`Ese día me dijiste que sí y fue el día más feliz de mi vida, mi amorcito 💗. Lloré de la emoción que me dijeras que si.
Desde entonces cada día a tu lado es mi lugar favorito del mundo 💗 gracias por hacer mis dias mas felices mi amor 💗 y prometo cada dia tratar de que seas feliz y sonrias por
siempre 💗 gracias por cada momentito a tu lado mi amorcito 💗 te amoooooooooooooooooo 💗.` },
  { titulo:"Aventuras", fecha:"Todo este tiempo", foto:60,
    texto:`Fuimos al Parque de las Leyendas, a la fuente, a las casitas rosadas y a mil lugares más.
Tú siempre con tu hermosa sonrisa mi amorcito 💗, y yo siempre sin nunca te soltare de la mano mi amor 💗 espero podamos seguir teniendo mas aventuras juntitos, y poder lograr
todo lo que nos proponemos 💗 siempre estare ahi para ti mi princesita 💗.` },
  { titulo:"Y hoy cumples 22", fecha:"Hoy", foto:111,
    texto:`Hoy cumples 22 mi amorcito 💗 ya estas viejita jajajaj espero poder estar contigo cada dia y cada año mas mi vida 💗 gracias por todo este tiempo a tu lado y hacerme
    el hombre mas feliz del mundo 💗 gracias por ser mi lugar seguro 💗 espero en estos 22 años logres muchas cosas y se que lo haras y estare apoyandote siempre mi amor 💗.
Esta página la hice con todo mi cariño, mi princesita chiquita 💗. Que este año venga lleno de cosas lindas para ti mi vida 💗` }
];

/* Álbum real: [foto, frase corta] */
const ALBUM = [
  [78,""],[106,""],[48,""],[60," "],[111," "],[92,"  "],
  [54,""],[118,""],[75,""],[88,""],[69,""],[124,""],
  [3,""],[72,""],[58,""],[129,""],[12,""],[97,""],
  [71,""],[141,""],[104,""],[133,""],[63,""],[134,""]
];

/* Solo 3 videos especiales (para ver con calma) */
const VIDEOS = [
  { f:"v06", t:"" },
  { f:"v03", t:"" },
  { f:"v12", t:"" }
];

/* 22 razones: una por cada girasol (cámbialas por las tuyas) */
const RAZONES = [
  "Por tu sonrisa, que me ilumina el dia mi amorcito 💗.",
  "Por cuidarme siempre 💗.",
  "Por ser mi enojona linda 💗 jajaja.",
  "Por tus abrazos, donde me siento en casa y seguro 💗.",
  "Por tu paciencia conmigo 💗 cuando ni yo me entiendo.",
  "Por cómo me miras 💗.",
  "Por ser la mejor novia del mundo 💗, buena hija y buena mujer 💗.",
  "Por siempre tratar de hacerme sentir bien 💗.",
  "Por quedarte a mi lado a pesar de todo 💗.",
  "Por tu forma de amar tan bonita 💗.",
  "Por tus mensajes que me alegran el día 💗.",
  "Por cada salida y cada foto contigo 💗.",
  "Por ser fuerte aunque no te des cuenta 💗.",
  "Por ser mi princesita chiquita 💗 mi nini nini jajaja.",
  "Por tus besitos 💗.",
  "Por entenderme sin que yo diga nada 💗.",
  "Por hacerme querer ser mejor persona 💗.",
  "Por las risas tontas que solo tenemos nosotros 💗.",
  "Por confiar en mí 💗.",
  "Por ser tu misma conmigo 💗.",
  "Por elegirme cada día 💗.",
  "Porque simplemente te amo, a la luna, a pasitos de hurón sin piernitas 💗."
];

/* Carta final */
const CARTA = {
  para:"Para ti, mi princesita 💗",
  texto:`Mi amorcito 💗, hoy cumples 22 y yo no podría estar más orgulloso y agradecido de estar a tu lado.
Gracias por cada risa, cada abrazo y cada día a tu lado mi amorcito 💗. Gracias por ser mi la mejor novia del mundo, mi compañera y mi lugar favorito en el mundo.
Espero que el año que viene sea mucho mejor mi amorcito 💗 desearte lo mejor siempre y no olvides que estare en cada paso que des 💗 ya espero con ansias algun dia ya
poder vivir juntitos y tener nuestra casita 💗 se que nos esforzaremos por conseguirlo mi amor 💗 gracias por permitirme estar a tu lado mi amorcito 💗 eres y seras siempre
el amor de mi vida 💗.`,
  frase:"te amo mucho, mucho, mucho, a la luna, a pasitos de hurón sin piernitas ♡",
  firma:"psdt: ya estas viejita jajaja"
};

/* Tus stickers (déjalos en media/stickers/). Si no existe el archivo, simplemente no se muestra. */
const STICKERS = {
  pareja:"media/stickers/pareja.jpg",
  dos:"media/stickers/dos.jpg",
  caras:"media/stickers/caras.jpg"
};
