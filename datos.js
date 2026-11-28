// ============================================================
//  DATOS DE LA INVITACIÓN — edita solo este archivo.
//  · Textos: cambia lo que está entre comillas.
//  · Fotos: guarda la foto en la carpeta img/ y pon aquí su nombre.
//    Si una foto todavía no llegó, deja foto: "" y se verá un marco
//    con el texto «Foto próximamente».
// ============================================================
window.INVITACION = {
  colegio: "I.E. N.° 159",
  colegioNombre: "«Glorioso 10 de Octubre»",
  insignia: "img/insignia.png",

  // Música: video de YouTube y tramo que suena (en segundos)
  musica: { youtubeId: "uYes9DSVacA", inicio: 11, fin: 136 },

  // Cara 1 · Portada
  portada: {
    titulo1: "Despedida",
    titulo2: "a Quinto",
    frase: "Un adiós lleno de gratitud, para quienes dejan una huella imborrable en nuestra institución.",
    foto: "img/profesores.jpg",
    pieFoto: "Nuestros maestros"
  },

  // Caras 2 a 6 · Un salón por cara (orden de aparición)
  salones: [
    { salon: "5.° «A»", promocion: "SUHANI",  foto: "" },
    { salon: "5.° «B»", promocion: "STYLE",   foto: "" },
    { salon: "5.° «C»", promocion: "D'COUSS", foto: "" },
    { salon: "5.° «D»", promocion: "AURA",    foto: "" },
    { salon: "5.° «E»", promocion: "ELITE",   foto: "img/5e-elite.jpg" }
  ],
  lemaSalon: "Invitación de 4.° a 5.° grado",

  // Cara 7 · La invitación
  invitacion: {
    intro: "Los estudiantes, comités y tutoras de cuarto los invitamos a participar de la ceremonia:",
    evento: "Despedida a Quintos",
    fecha: "Miércoles 02 de diciembre",
    hora: "10:30 a. m.",
    lugar: "Loza Deportiva de la I.E. N.° 159",
    nota: "Asistir correctamente uniformados",
    cierre: "¡Tu presencia hará de este momento un recuerdo inolvidable!"
  }
};
