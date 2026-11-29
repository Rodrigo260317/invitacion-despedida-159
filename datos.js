// ============================================================
//  DATOS DE LA INVITACIÓN — edita solo este archivo.
//  · Textos: cambia lo que está entre comillas.
//  · Fotos: guarda la foto en la carpeta img/ y pon aquí su nombre.
// ============================================================
window.INVITACION = {
  colegio: "I.E. N.° 159 «Glorioso 10 de Octubre»",
  insignia: "img/insignia.png",

  // Música: video de YouTube y tramo que suena (en segundos)
  musica: { youtubeId: "uYes9DSVacA", inicio: 11, fin: 136 },

  // Pantalla 1 · Portada
  portada: { linea1: "¡Felicidades!", linea2: "PROMO", anio: "2026" },

  // Pantalla 2 · Invitación de apertura
  apertura: { quien: "La Pre Promo", anio: "2027", texto: "Los invita a pasar un momento súper especial en su:", evento: "Despedida" },

  // Pantalla 3 · Dedicatoria
  dedicatoria: {
    titulo: "Dedicatoria",
    texto: [
      "Hoy no es un adiós, es un ¡hasta luego!, ustedes se van, pero dejan su fuego.",
      "Dejan su risa, su voz y su huella, como una estrella para empezar una nueva etapa."
    ],
    anio: "2026"
  },

  // Pantallas 4 a 8 · Una por promoción (orden de aparición)
  promociones: [
    { salon: "5.° «A»", nombre: "SUHANI",  lema: "Siempre Unidos Hasta Alcanzar Nuestros Ideales",            foto: "img/5a-suhani.jpg" },
    { salon: "5.° «B»", nombre: "STYLE",   lema: "Siempre Triunfaremos Y Lograremos Éxitos",                  foto: "img/5b-style.jpg" },
    { salon: "5.° «C»", nombre: "D’COUSS", lema: "Diferentes caminos, Un Solo Sueño",                         foto: "img/5c-dcouss.jpg" },
    { salon: "5.° «D»", nombre: "AURA",    lema: "Amigos Unidos, Rompiendo Adversidades",                     foto: "img/5d-aura.jpg" },
    { salon: "5.° «E»", nombre: "ELITE",   lema: "Estudiantes luchando imparables por transformar el mañana", foto: "img/5e-elite.jpg" }
  ],
  anioPromo: "2026",

  // Pantalla 9 · Datos del evento
  evento: {
    titulo1: "Ceremonia", titulo2: "de Despedida",
    fecha: "Miércoles 02 de diciembre",
    hora: "10:30 a. m.",
    lugar: "Losa deportiva de la I.E. «Glorioso 10 de Octubre»",
    nota: "Asistir correctamente uniformados",
    cierre: "¡Los esperamos!"
  },

  // Pantalla 10 · Mensaje final
  final: {
    texto: [
      "Fueron ejemplo, fueron inspiración.",
      "Hoy celebramos con ustedes su graduación.",
      "Deseamos que siempre lleven consigo todos sus aprendizajes y dejen huella en el lugar que pisen."
    ],
    firma: "Con cariño se despide la Pre Promo 2027"
  }
};
