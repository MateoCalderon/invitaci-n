/* =====================================================
   CONFIGURACIÓN — edita esta parte
   ===================================================== */
const CONFIG = {
  Casa: "HERE!",                 // letrero de la casita
  Sorpresa: "Sorpresas",         // firma: "Con cariño, ..." y "... te espera dentro"
  anio: 2026,                    // año del calendario (diciembre de este año)
  titulo: "Mente de Tiburón",    // título grande de la segunda página
  modoPrueba: true,              // true = funciona index.html?dia=5 para probar. Ponlo en false ANTES de enviarlo.
  musica: "",                    // canción por defecto para todos ("" = solo suenan los regalos que tengan su propia música)
  volumen: 0.6,                  // de 0 a 1
  ntfyTema: "adviento-mente-tiburon-7x9k2m",  // tu canal de notificaciones (ntfy.sh)
};

/*
  Los 24 regalos. Cuatro tipos:
    { tipo: "texto",  titulo: "...", texto: "..." }                 -> carta
    { tipo: "imagen", titulo: "...", src: "regalos/foto1.jpg", pie: "..." }
    { tipo: "gif",    titulo: "...", src: "regalos/abrazo.gif", pie: "..." }
    { tipo: "mixto",  titulo: "...", src: "regalos/foto2.jpg", texto: "..." }   -> texto arriba y foto (o gif) abajo
    { tipo: "sobre", ... }   -> solo para el día 24: sobre que se rasga y carta (ver el regalo 24 más abajo)

  Elegir una opción (opcional) en cualquier regalo, y te llega una notificación:
    pregunta: "¿A dónde vamos?", opciones: ["Cine", "Pizza", "Parque"]       (solo texto)
    opciones con imagen: [{ texto: "Pizza", imagen: "regalos/pizza.jpg", mensaje: "..." }, ...]

  Música (opcional) en cualquier regalo:
    musica: "musica/cancion.mp3"   -> suena esa canción en vez de la de CONFIG
    inicio: 42                     -> empieza en el segundo 42 (por ejemplo, en el coro)
    musica: ""                     -> ese regalo se abre sin música

  Pon tus fotos y gifs en la carpeta "regalos/". Usa \n para saltos de línea.
*/
const REGALOS = [
  /* 1  */ { tipo: "mixto", src: "cafe.jpg", texto: "Lindo Diciembre 🫶. \nPodemos comenzar con un café, no olvides pedírmelo Mente de Tiburón." },
  /* 2  */ { tipo: "mixto", src: "chimenea.gif", titulo: "La mejor Patrona", texto: "Me encanta cómo contigo todo es natural y podemos hablar y hasta llegar a reflexionar muchas cosas, se siente tan cálido que puedo llegar a hablar horas contigo ❤️." },
  /* 3  */ { tipo: "mixto", src: "rosas.jpg", titulo: "Un Presente", texto: "Te ganaste este regalo! Puedes canjearlo cuando nos veamos 🥰" },
  /* 4  */ { tipo: "mixto", titulo: "Otro Presente", src: "medias.jpg", texto: "Estás muy afortunada! ✨ Puedes canjearlo para ir a la par" },
  /* 5  */ { tipo: "mixto", titulo: "Para recordarte que eres una gran persona 🫶❤️", src: "perrito.gif", texto: "Llegarás muy lejos Mente de Tiburón jamás dudes de eso" },
  /* 6  */ { tipo: "mixto", titulo: "✨Hoy es el diaaa!!!✨", src: "amigos.jpg", texto: "Este día te lo dedico a ti 🫶❤️ espero que te guste!! \nSin importar qué suceda, eres de las personas más bonitas que he podido conocer" },
  /* 7  */ { tipo: "mixto", titulo: "Mente de Tiburón 🦈 ", src: "CEO.jpg", texto: "Dicen que los tiburones nunca dejan de avanzar, y creo que algo de eso tienes tú! Esa cabeza tuya, tus ideas y esa manera tan particular que tienes de ver las cosas me darán la razón de que algún día estarás en lo más alto. \nSigue siendo esa persona tan increíble ❤️" },
  /* 8  */ { tipo: "mixto", titulo: "Una dulce construcción 🍪", src: "casa.gif", texto: "Era obvio que un día no bastaría para hacer todas las cosas que quedamos \nPor eso aún puedes reclamar otro día para poder hacer las cosas que nos faltaron, así como construir una casita de jengibre ❤️✨" },
  /* 9  */ { tipo: "mixto", src: "9.jpg", titulo: "Palabras de un súbdito JAJA ❤️", texto: "Espero que nunca te falten motivos para sonreír y personas que te recuerden lo increíble que eres. A veces uno coincide con personas que hacen más bonitos los días sin siquiera proponérselo, y me alegra mucho que tú seas una de ellas. 🫶🏻" },
  /* 10 */ { tipo: "mixto", titulo: "Otro Regalo 🎁", src: "10.jpg", texto: "Mente de Tiburón, estás de suerte te topaste con este presente 🫶🏻 no olvides canjearlo la próxima que nos veamos" },
  /* 11 */ { tipo: "mixto", src: "11.gif", titulo: "Otra cosa más que podemos hacer 📝", texto: "No pudimos sacar los prohibidos así que la próxima podemos sacar los navideños 🎄🕺 JAJAJA", musica: "navidad.mp3" },
  /* 12 */ { tipo: "texto", titulo: "Fallos técnicos 🔧🥺", texto: "Se presentaron fallos el día de hoy, por las molestias presentadas a cambio podrá escoger una opción", pregunta: "¿Qué te gustaría hacer nuestra próxima cita? 🫶🏻❤️", opciones: [
    { texto: "Hacer un Picnic 🧺☀️",  imagen: "picnic.jpg",  mensaje: "Va ya llevaré todo! 🫶🏻😄" },
    { texto: "Un combate 1 a 1 🥊💥", imagen: "fight.jpg", mensaje: "Uyyy no tendrás la mínima oportunidad!! 👊🫶🏻" },
    { texto: "Ver una peli en el cine 🎞️🍿", imagen: "cine.jpg",   mensaje: "Ahí vemos quién come más canguil 🫶🏻😌" },] },
  /* 13 */ { tipo: "mixto", src: "caramelo.jpg", titulo: "Ya una semana 🥺", texto: "Sigo sin creer que ya ha pasado una semana desde que nos vimos Mente de Tiburón 🫶🏻❤️ \nEspero poder estar juntos otra vez, me lo pasé genial a tu lado. \nHasta eso un abrazote con cariño!! y una fundita de caramelos. 😌🍬" },
  /* 14 */ { tipo: "texto", titulo: "Día de prueba 📝", texto: "Lo sé, lo sé, es feo una prueba sorpresa 🫠 pero tiene su lado bueno!! Si respondes bien podrás llevarte un premio 🏆 \n¿Qué crees que es lo que más me gusta de mi Patrona? ❤️ psdt: El premio es sorpresa!", opciones: [
    { texto: "Sus ojos, todos bellos y hermosos!!✨",  imagen: "mal.jpg",  mensaje: "Aunque sí son ojos muy bonitos, no es lo que me llamó la atención sobre mi Patrona 🫶🏻😌" },
    { texto: "Su risa y sonrisa toda radiante 🫶🏻❤️", imagen: "mal.jpg", mensaje: "Uyyy aunque sí me quedé muy flipado, no es lo que más me gusta 🫶🏻😌" },
    { texto: "Su forma de pensar y ver las cosas 🤔", imagen: "ok.gif",   mensaje: "SIII!! es lo que más me gusta, desde que la conocí he aprendido a ver muchas cosas de diferente perspectiva 🫶🏻" },] },
  /* 15 */ { tipo: "mixto", titulo: "Con cariño 🫶🏻", src: "cora.jpg", texto: "De todas las personas que existen en el mundo, sigo sin creer que me topara contigo, quizá no fue en el mejor momento pero aun así soy feliz porque pude conocer y tener lindos sentimientos por alguien! Eres una persona increíble!!! 🥰\Siempre contaras con mi amistad Mente de tiburón" },
  /* 16 */ { tipo: "mixto", titulo: "Espíritu Navideño 🎄", texto: "Puedes creer que ya faltan menos de dos semanas para Navidad Mente de Tiburón!!!! Yo ya voy a empezar a usar las medias navideñas JAJAJA 🎅", src: "16.gif"},
  /* 17 */ { tipo: "mixto", titulo: "Chiste navideño malo del día 🎄", texto: "¿Qué le dijo un muñeco de nieve a otro?\n\n— Qué raro, huele a zanahoria 🥕⛄\n\n(Sí, me demoré en escribirlo. No, no me arrepiento.)", src: "17.jpg"},
  /* 18 */ { tipo: "mixto", titulo: "Ya tienes pensado qué pedirle a Santa? 🎅", texto: "Quedan pocos días Mente de Tiburón!!! Ya sabes qué pedir para esta navidad? 🤔 O porque eres chaparrita Santa te llevará al Polo Norte para que le ayudes con los demás Duendes 🛷🎁🎅 JAJAJA ", src: "18.gif" },
  /* 19 */ { tipo: "mixto", titulo: "Así es como te veo!! 🫶🏻", texto: "En la noche de la lluvia de estrellas 🌠 que no pude ver por la contaminación en la ciudad 🌆 JAJA. \nLa mañana siguiente apenas en el cielo se veía esta estrella.✨ \nY lo primero que se me vino a la mente fue tomar una foto 📸 JAJA, pero también que en el cielo existen millones de millones de estrellas sin embargo para mí solo hay una que brilla más que las demás y la puedo admirar. \nEn fin JAJA así es tu brillo para mí Mente de Tiburón 🫶🏻❤️", src: "19.jpg"},
  /* 20 */ { tipo: "mixto", titulo: "Últimos días 🗓️ Mente de Tiburón!!", texto: "Ya casi es Navidad!! WOW que rápido pasa el tiempo siento como si fuera ayer que hice este calendario, así que desde hoy se escucharán villancicos en estas últimas sorpresas 🎶🦌☃️", src: "20.jpg", musica: "villa1.mp3" },
  /* 21 */ { tipo: "mixto", titulo: "Este regalo es más para mí JAJA 🫶🏻❤️🌿", texto: "Mira Mente de tiburón!!! ¿Qué es eso que cuelga sobre nosotros? \nEs un muerdago! Uyyyy ya sabes la tradición JAJAJA ahora sí ya no hay excusa 😉🫶🏻❤️", src: "21.jpg", musica: "villa2.mp3" },
  /* 22 */ { tipo: "mixto", titulo: "Misión navideña 🎄🎅", texto: "Hola Mente de Tiburón, te tengo una misión JAJA", pregunta: "Nosotros nos vemos después de navidad pero aun así vamos a par con las medias y alguna ropa similar para combinar ¿Qué dices? ¿Aceptas la misión?", src: "22.jpg", musica: "villa3.mp3", opciones: [
    { texto: "Obvio bobis 🫶🏻😄", mensaje: "Va toca ver que podemos usar 🫶🏻❤️" },
    { texto: "No creo 😢", mensaje: "Vale, pero para Halloween 🎃 sí vamos bien disfrazados " },] },
  /* 23 */ { tipo: "mixto", titulo: "Penúltimo día 🥹", texto: "Ya mañana es víspera de navidad Mente de Tiburón, este tiempo que hemos pasado ha sido muy bonito. 🫶🏻 \n No sé si es triste que este calendario esté llegando a su final, pero yo te puedo decir de corazón ❤️ que disfruté hacerte esto, así que no importa si esto llegue a su final vendrán muchas más cosas bonitas para compartir y hacer! 🫶🏻❤️ TQM! ", src: "23.jpg", musica: "villa4.mp3"},
  /* 24 */ { tipo: "sobre", titulo: "El gran día",
    para: CONFIG.titulo,              // "Para:" en el sobre
    de: "Tu Subordinado 🫶🏻❤️",       // "De:" en el sobre: escribe aquí tu nombre
    postal: "postal.jpg",             // imagen del postal pegado en el sobre ("" = sin imagen)
    lugar: "Quito",                   // arriba a la derecha de la carta
    fecha: "24 de diciembre",
    anio: "2026",
    asunto: "Mi patrona preciosa 🫶🏻❤️",          // "Asunto: ..."
    texto: "Hoy quiero desearte una hermosa navidad! Que puedas celebrar y pasar un bello momento junto a quienes quieres. Yo estaré feliz de celebrar mi navidad sabiendo que aunque pese a la distancia estaremos cerca. \nTambién quiero expresar en palabras.... \nLo lindo que ha sido llegar hasta este momento contigo, me gusta ver cómo lo más simple del mundo termina convirtiéndose en algo maravilloso. \nPor eso estoy tan feliz porque nunca llegué a pensar que un simple click en mi teléfono se transformaría en poder compartir mi día a día contigo, una persona tan especial, hermosa e inteligente. \nY sobre todo feliz por tan linda coincidencia y conexión que hemos tenido, en este tiempo he aprendido a ver las cosas diferentes gracias a ti. \nTu presencia es valiosa para mí, tu voz me llena de energía, tu mirada me fascina, tu sonrisa me deslumbra, lo que quiero decir es gracias por todo! \Gracias por ser esa Mente de Tiburón que cada día me saca una sonrisa y que logra hacer que me vuelva alguien tierno y cariñoso. \n\nPsdt: Con mucho cariño, TQM Mente de Tiburón",   // el mensaje de la carta (usa \n para saltos de línea)
    musica: "villa5.mp3",            // música de fondo mientras ve el sobre y lee la carta (cámbiala por la tuya)
    // inicio: 0,                    // opcional: empezar la canción en el segundo 30
  },
];

/* =====================================================
   CÓDIGO — no hace falta tocar nada de aquí para abajo
   ===================================================== */
const $ = (s) => document.querySelector(s);
const CLAVE = "adviento_abiertos_" + CONFIG.anio;

/* Nombres en la página */
document.querySelectorAll("[data-ella]").forEach((e) => (e.textContent = CONFIG.Casa));
document.querySelectorAll("[data-el]").forEach((e) => (e.textContent = CONFIG.Sorpresa));
document.querySelectorAll("[data-titulo]").forEach((e) => (e.textContent = CONFIG.titulo));

/* ----- Qué día es hoy -----
   Para probar sin esperar: abre index.html?dia=5  (simula el 5 de diciembre) */
function diaActual() {
  const forzado = CONFIG.modoPrueba ? new URLSearchParams(location.search).get("dia") : null;
  if (forzado !== null) return Math.max(0, Math.min(24, parseInt(forzado, 10) || 0));

  const h = new Date();
  if (h.getFullYear() < CONFIG.anio) return 0;
  if (h.getFullYear() > CONFIG.anio) return 24;
  if (h.getMonth() < 11) return 0;            // antes de diciembre
  return Math.min(h.getDate(), 24);           // 1 dic -> 1, 3 dic -> 3 ... pasado el 24 -> 24
}

/* ----- Volver a cerrar todos los regalos -----
   Abre index.html?reiniciar una vez en tu navegador y quedan cerrados otra vez. */
if (new URLSearchParams(location.search).has("reiniciar")) {
  try {
    // borra los regalos abiertos (de cualquier año) y también las opciones elegidas
    Object.keys(localStorage)
      .filter((k) => k.startsWith("adviento_abiertos_") || k.startsWith("adviento_sobre24_") || k.startsWith("eleccion-"))
      .forEach((k) => localStorage.removeItem(k));
  } catch { /* sin almacenamiento */ }
  try {
    // limpia el ?reiniciar de la barra (en file:// algunos navegadores no lo permiten; no pasa nada)
    const q = new URLSearchParams(location.search);
    q.delete("reiniciar");
    history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : ""));
  } catch { /* se queda el ?reiniciar en la barra, es inofensivo */ }
}

/* ----- Regalos abiertos (se recuerdan en el navegador) ----- */
function leerAbiertos() {
  try { return JSON.parse(localStorage.getItem(CLAVE)) || []; } catch { return []; }
}
function guardarAbiertos(lista) {
  try { localStorage.setItem(CLAVE, JSON.stringify(lista)); } catch { /* sin almacenamiento */ }
}
let abiertos = leerAbiertos();

/* ----- Pantallas ----- */
function mostrarPantalla(id) {
  document.querySelectorAll(".pantalla").forEach((p) => p.classList.toggle("activa", p.id === id));
  window.scrollTo(0, 0);
  if (id === "puerta") iniciarNieveFondo(); else pararNieveFondo();
}

function irAPuerta() {
  cerrarModal("regalo");
  cerrarModal("espera");
  $("#btn-puerta").classList.remove("abierta");
  $("#escena").classList.remove("zoom");
  $("#puerta").classList.remove("entrando");
  $("#destello").classList.remove("encendido");
  mostrarPantalla("puerta");
}

$("#btn-puerta").addEventListener("click", () => {
  const puerta = $("#btn-puerta");
  if (puerta.classList.contains("abierta")) return;
  puerta.classList.add("abierta");                       // la puerta se abre hacia adentro
  $("#puerta").classList.add("entrando");
  setTimeout(() => $("#escena").classList.add("zoom"), 650);        // la cámara entra por la puerta
  setTimeout(() => $("#destello").classList.add("encendido"), 2000); // la luz lo llena todo
  setTimeout(() => {
    pintarRejilla();
    mostrarPantalla("calendario");
    $("#destello").classList.remove("encendido");
  }, 2700);
});

$("#btn-volver-cal").addEventListener("click", irAPuerta);

/* ----- Calendario ----- */
const COLORES = ["c-rojo", "c-crema", "c-vino", "c-crema", "c-rojo", "c-vino", "c-vino", "c-rojo", "c-crema"];

/* Mosaico: cada casilla es [ancho, alto] en celdas. Están calculados para que encajen sin huecos.
   - pantalla ancha: 6 columnas x 6 filas   - celular: 4 columnas x 9 filas
   El primer cuadro grande (2x2) siempre es el regalo del 24. El resto de días van mezclados. */
const DISENOS = {
  ancho: { cols: 6, spans: [[1,1],[1,1],[1,1],[1,1],[1,1],[1,2],[1,1],[2,2],[2,2],[2,1],[2,1],[1,1],[2,1],[1,1],[1,1],[1,1],[1,1],[1,2],[1,2],[1,1],[1,1],[1,1],[1,1],[1,1]] },
  estrecho: { cols: 4, spans: [[1,2],[1,1],[1,1],[1,1],[1,2],[2,2],[1,1],[1,1],[1,1],[2,1],[1,1],[1,1],[1,1],[2,1],[2,2],[1,1],[1,1],[1,1],[1,1],[2,1],[1,2],[1,1],[1,1],[1,1]] },
};
const ORDEN = [14, 19, 20, 4, 22, 9, 1, 12, 5, 8, 2, 3, 13, 10, 11, 16, 6, 7, 17, 21, 23, 18, 15];
const anchoQuery = matchMedia("(min-width: 640px)");

function pintarRejilla() {
  const hoy = diaActual();
  const rejilla = $("#rejilla");
  const diseno = anchoQuery.matches ? DISENOS.ancho : DISENOS.estrecho;
  rejilla.innerHTML = "";
  rejilla.style.setProperty("--c", diseno.cols);

  let sig = 0;
  let puesto24 = false;

  diseno.spans.forEach(([w, h]) => {
    let n;
    if (!puesto24 && w === 2 && h === 2) { n = 24; puesto24 = true; }
    else n = ORDEN[sig++];

    const b = document.createElement("button");
    b.type = "button";
    b.className = "casilla " + (n === 24 ? "c-oro" : COLORES[(n * 5) % COLORES.length]);
    if (w * h >= 4) b.classList.add("grande");
    else if (w * h === 2) b.classList.add("mediana");
    b.style.gridColumn = `span ${w}`;
    b.style.gridRow = `span ${h}`;
    b.setAttribute("role", "listitem");
    b.dataset.dia = n;

    const disponible = n <= hoy;
    const yaAbierto = abiertos.includes(n);

    if (!disponible) {
      b.classList.add("bloqueada");
      b.setAttribute("aria-label", `Regalo del ${n} de diciembre, aún no disponible`);
    } else if (yaAbierto) {
      b.classList.add("abierta");
      b.setAttribute("aria-label", `Regalo del ${n} de diciembre, ya abierto. Toca para verlo otra vez`);
    } else {
      b.setAttribute("aria-label", `Abrir el regalo del ${n} de diciembre`);
      if (n === hoy) b.classList.add("hoy");
    }

    if (yaAbierto && disponible) {
      b.innerHTML = `<span class="num">${n}</span>` + miniatura(REGALOS[n - 1]);
    } else {
      b.innerHTML = `<span class="num-d">${n}</span>`;
    }

    b.addEventListener("click", () => alPulsar(n, b));
    rejilla.appendChild(b);
  });
}

// si giran el celular o cambian el tamaño de la ventana, se reordena el mosaico
anchoQuery.addEventListener("change", () => {
  if ($("#calendario").classList.contains("activa")) pintarRejilla();
});

function miniatura(r) {
  if (r.tipo === "sobre") {
    return r.postal
      ? `<span class="mini-img" style="background-image:url('${r.postal}')"></span>`
      : `<span class="mini-texto">${(r.para || "").replace(/</g, "&lt;")}</span>`;
  }
  if (r.tipo === "imagen" || r.tipo === "gif" || r.tipo === "mixto") {
    return `<span class="mini-img" style="background-image:url('${r.src}')"></span>`;
  }
  const t = (r.texto || "").replace(/</g, "&lt;");
  return `<span class="mini-texto">${t}</span>`;
}

function alPulsar(n, boton) {
  if (n > diaActual()) {
    boton.classList.remove("tiembla");
    void boton.offsetWidth;             // reinicia la animación si pulsa varias veces
    boton.classList.add("tiembla");
    setTimeout(() => abrirModal("espera"), 380);
    return;
  }

  const primera = !abiertos.includes(n);
  if (primera) {
    abiertos.push(n);
    guardarAbiertos(abiertos);
  }
  mostrarRegalo(n, primera);
  abrirModal("regalo");
  reproducirMusica(REGALOS[n - 1]);
  lanzarNieve();
  pintarRejilla();                      // la casilla pasa a verse en mini detrás de la ventana
}

/* ----- Contenido del regalo ----- */
function mostrarRegalo(n, primera) {
  const r = REGALOS[n - 1];
  $("#regalo-dia").textContent = `${n} de diciembre`;
  $("#regalo-titulo").textContent = r.titulo || "";

  const cuerpo = $("#regalo-cuerpo");
  cuerpo.innerHTML = "";
  s24Limpiar(cuerpo);                                // por si antes estaba el sobre del día 24
  if (r.tipo === "sobre") { s24Render(cuerpo, r, primera); return; }

  const conImagen = r.tipo === "imagen" || r.tipo === "gif" || r.tipo === "mixto";
  const conTexto = r.tipo === "texto" || r.tipo === "mixto";

  if (conTexto) {
    const p = document.createElement("p");
    p.className = "carta";
    p.textContent = r.texto || "";
    cuerpo.appendChild(p);
  }

  if (conImagen) {
    const img = new Image();
    img.alt = r.pie || r.titulo || "";
    if (r.tipo === "mixto") img.className = "con-texto";
    img.onerror = () => {
      img.remove();
      const e = document.createElement("p");
      e.className = "error";
      e.textContent = `No encuentro la imagen ${r.src}. Revisa que esté en la carpeta.`;
      cuerpo.prepend(e);
    };
    img.src = r.src;
    cuerpo.appendChild(img);
    if (r.pie) {
      const p = document.createElement("p");
      p.className = "pie";
      p.textContent = r.pie;
      cuerpo.appendChild(p);
    }
  }
  if (r.opciones && r.opciones.length) pintarOpciones(n, r, cuerpo);
  cuerpo.scrollTop = 0;
}

/* ----- Elegir una opción y avisarte por notificación ----- */
function notificar(titulo, mensaje) {
  // petición "simple" (texto plano, sin cabeceras): no necesita permisos CORS y funciona en todos los navegadores
  const url = `https://ntfy.sh/${encodeURIComponent(CONFIG.ntfyTema)}?title=${encodeURIComponent(titulo)}&tags=gift`;
  return fetch(url, { method: "POST", mode: "no-cors", body: mensaje });
}

// Cada opción puede ser un texto ("Pizza") o un objeto { texto, imagen, mensaje }
function normalizarOpcion(o) {
  return typeof o === "string" ? { texto: o } : o;
}

function pintarOpciones(n, r, cuerpo) {
  const clave = `eleccion-${n}`;
  let guardada = null;
  try { guardada = localStorage.getItem(clave); } catch (e) {}

  const caja = document.createElement("div");
  caja.className = "opciones";
  caja.style.cssText = "width:100%;display:flex;flex-direction:column;align-items:center;margin-top:12px;";
  cuerpo.appendChild(caja);

  const opciones = r.opciones.map(normalizarOpcion);

  function mostrarElegida(op) {                    // muestra lo que eligió, con su imagen y mensaje
    caja.innerHTML = "";
    const t = document.createElement("p");
    t.className = "pie";
    t.textContent = `Elegiste: ${op.texto} ✨`;
    caja.appendChild(t);
    if (op.imagen) {
      const img = new Image();
      img.alt = op.texto;
      img.style.marginTop = "8px";
      img.onerror = () => img.remove();
      img.src = op.imagen;
      caja.appendChild(img);
    }
    if (op.mensaje) {
      const m = document.createElement("p");
      m.className = "carta";
      m.style.marginTop = "8px";
      m.textContent = op.mensaje;
      caja.appendChild(m);
    }
    cuerpo.scrollTo({ top: cuerpo.scrollHeight, behavior: "smooth" });
  }

  const previa = opciones.find((o) => o.texto === guardada);
  if (previa) { mostrarElegida(previa); return; }  // ya eligió antes: no puede cambiar

  if (r.pregunta) {
    const q = document.createElement("p");
    q.className = "carta";
    q.style.marginBottom = "6px";
    q.textContent = r.pregunta;
    caja.appendChild(q);
  }
  const fila = document.createElement("div");
  fila.style.cssText = "display:flex;flex-wrap:wrap;justify-content:center;gap:8px;";
  caja.appendChild(fila);
  const estado = document.createElement("p");
  estado.className = "pie";
  caja.appendChild(estado);

  opciones.forEach((op) => {
    const bt = document.createElement("button");
    bt.className = "btn-llenar";
    bt.textContent = op.texto;
    bt.onclick = () => {
      fila.querySelectorAll("button").forEach((x) => (x.disabled = true));
      estado.textContent = "Enviando…";
      notificar(`Regalo ${n} 🎁`, `Eligió: ${op.texto}`)
        .then(() => {
          try { localStorage.setItem(clave, op.texto); } catch (e) {}
          mostrarElegida(op);
        })
        .catch(() => {
          estado.textContent = "No se pudo enviar, intenta de nuevo.";
          fila.querySelectorAll("button").forEach((x) => (x.disabled = false));
        });
    };
    fila.appendChild(bt);
  });
}

/* ----- Música al abrir un regalo ----- */
const audio = new Audio();
audio.loop = true;
let fundido = null;

function reproducirMusica(r) {
  const src = r.musica !== undefined ? r.musica : CONFIG.musica;
  clearInterval(fundido);
  if (!src) { audio.pause(); return; }
  if (audio.src !== new URL(src, location.href).href) audio.src = src;
  audio.volume = CONFIG.volumen ?? 0.6;
  audio.currentTime = r.inicio || 0;
  audio.play().catch(() => { /* archivo no encontrado o el navegador lo bloqueó */ });
}

function pararMusica() {
  if (audio.paused) return;
  clearInterval(fundido);
  const inicial = audio.volume;
  let paso = 0;
  fundido = setInterval(() => {       // baja el volumen poco a poco y luego pausa
    paso++;
    audio.volume = Math.max(0, inicial * (1 - paso / 12));
    if (paso >= 12) { clearInterval(fundido); audio.pause(); }
  }, 40);
}

/* ----- Modales ----- */
let ultimoFoco = null;

function abrirModal(cual) {
  const m = $("#modal-" + cual);
  ultimoFoco = document.activeElement;
  m.classList.add("abierto");
  m.setAttribute("aria-hidden", "false");
  (cual === "regalo" ? $("#btn-x") : $("#btn-aviso")).focus({ preventScroll: true });
}

function cerrarModal(cual) {
  const m = $("#modal-" + cual);
  if (!m.classList.contains("abierto")) return;
  m.classList.remove("abierto");
  m.setAttribute("aria-hidden", "true");
  if (cual === "regalo") pararMusica();
  if (ultimoFoco && document.body.contains(ultimoFoco)) ultimoFoco.focus({ preventScroll: true });
}

$("#btn-x").addEventListener("click", () => cerrarModal("regalo"));
$("#btn-aviso").addEventListener("click", () => cerrarModal("espera"));
document.querySelectorAll("[data-cerrar]").forEach((e) =>
  e.addEventListener("click", () => cerrarModal(e.dataset.cerrar))
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { cerrarModal("espera"); cerrarModal("regalo"); }
});

/* ----- Nieve (dura unos segundos) ----- */
const lienzo = $("#nieve");
const ctx = lienzo.getContext("2d");
let copos = [];
let nevando = false;

function ajustarLienzo() {
  const d = window.devicePixelRatio || 1;
  lienzo.width = innerWidth * d;
  lienzo.height = innerHeight * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
}
addEventListener("resize", ajustarLienzo);
ajustarLienzo();

function lanzarNieve(segundos = 4.5) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const fin = performance.now() + segundos * 1000;
  let ultimo = performance.now();

  if (!nevando) { nevando = true; requestAnimationFrame(cuadro); }
  nieveHasta = fin;

  function cuadro(t) {
    const dt = Math.min((t - ultimo) / 16.7, 3);
    ultimo = t;
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    // mientras dure el tiempo, salen copos nuevos arriba; luego solo terminan de caer
    if (t < nieveHasta) {
      const n = Math.round(innerWidth / 160);
      for (let i = 0; i < n; i++) {
        copos.push({
          x: Math.random() * innerWidth,
          y: -10,
          r: 1.5 + Math.random() * 3.5,
          vy: 1 + Math.random() * 1.8,
          fase: Math.random() * 6.28,
          vx: 0.4 + Math.random() * 0.8,
        });
      }
    }

    ctx.fillStyle = "rgba(255,255,255,.92)";
    copos = copos.filter((c) => c.y < innerHeight + 10);
    for (const c of copos) {
      c.y += c.vy * dt;
      c.fase += 0.03 * dt;
      c.x += Math.sin(c.fase) * c.vx * dt;
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, 6.283);
      ctx.fill();
    }

    if (copos.length || t < nieveHasta) requestAnimationFrame(cuadro);
    else { nevando = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
}
let nieveHasta = 0;


/* =====================================================
   MARCO NAVIDEÑO — se dibuja con código (sin imágenes)
   ===================================================== */
function ramaSVG() {
  const cols = ["#143f2a", "#1d5a3a", "#2f7d4f", "#43996a"];
  let s = '<line x1="0" y1="30" x2="198" y2="30" stroke="#5b3a21" stroke-width="2.6" stroke-linecap="round"/>';
  for (let i = 0; i < 26; i++) {
    const x = 6 + i * 7;
    const largo = 26 - i * 0.7;
    for (const lado of [-1, 1]) {
      const y2 = 30 + lado * largo * (0.75 + 0.25 * (((i * 7) % 5) / 4));
      const x2 = x + 10 + (i % 3);
      s += `<line x1="${x}" y1="30" x2="${x2}" y2="${y2.toFixed(1)}" stroke="${cols[(i + (lado > 0 ? 1 : 0)) % 4]}" stroke-width="3.4" stroke-linecap="round"/>`;
    }
  }
  return `<svg viewBox="0 0 200 60" aria-hidden="true">${s}</svg>`;
}

const LAZO_SVG = `<svg viewBox="0 0 140 100" aria-hidden="true">
  <path d="M64 54 L40 96 L58 88 L66 98 L76 60 Z" fill="#a81d1d" stroke="#e9b949" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M76 54 L100 96 L82 88 L74 98 L64 60 Z" fill="#b92424" stroke="#e9b949" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M70 50 C40 4 2 8 6 42 C9 70 40 72 70 50 Z" fill="#c62828" stroke="#e9b949" stroke-width="2" stroke-linejoin="round"/>
  <path d="M70 50 C100 4 138 8 134 42 C131 70 100 72 70 50 Z" fill="#c62828" stroke="#e9b949" stroke-width="2" stroke-linejoin="round"/>
  <path d="M66 48 C44 20 22 20 18 38" fill="none" stroke="#e5605a" stroke-width="3" stroke-linecap="round"/>
  <path d="M74 48 C96 20 118 20 122 38" fill="none" stroke="#e5605a" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="70" cy="51" rx="11" ry="13" fill="#9c1818" stroke="#e9b949" stroke-width="1.6"/>
</svg>`;

function construirMarco() {
  const decor = $("#decor");
  if (!decor || decor.childElementCount) return;
  const RAMA = ramaSVG();

  // posición dentro de una esquina: x desde el lado, y desde el borde (arriba o abajo)
  const colocar = (el, x, y, ancho, arriba) => {
    el.style.left = x + "%";
    el.style[arriba ? "top" : "bottom"] = y + "%";
    el.style.width = ancho + "%";
  };

  const plantilla = {
    arriba: {
      lazo: [8, 8, 56],
      bolas: [["dorada", 58, 22, 15], ["roja", 12, 52, 13]],
      estrellas: [[70, 6, 8], [46, 50, 8], [82, 36, 7]],
    },
    abajo: {
      lazo: null,
      bolas: [["roja", 14, 14, 22], ["dorada", 50, 7, 16], ["roja", 72, 24, 12]],
      estrellas: [[30, 54, 8], [66, 50, 9], [86, 10, 8]],
    },
  };

  ["tl", "tr", "bl", "br"].forEach((pos, k) => {
    const arriba = pos[0] === "t";
    const t = arriba ? plantilla.arriba : plantilla.abajo;
    const esq = document.createElement("div");
    esq.className = `esq ${pos} ${arriba ? "t" : "b"}`;

    // 3 ramas en abanico
    const ang = arriba ? [8, 34, 60] : [-8, -34, -60];
    const anchos = [100, 86, 66];
    ang.forEach((a, i) => {
      const p = document.createElement("div");
      p.className = "pivote";
      p.style.setProperty("--a", a + "deg");
      p.style.animationDelay = -(i * 1.3 + k * 0.7) + "s";
      p.innerHTML = `<div class="rama" style="width:${anchos[i]}%">${RAMA}</div>`;
      esq.appendChild(p);
    });

    if (t.lazo) {
      const l = document.createElement("div");
      l.className = "item lazo";
      l.style.animationDelay = -k * 0.8 + "s";
      colocar(l, t.lazo[0], t.lazo[1], t.lazo[2], arriba);
      l.innerHTML = LAZO_SVG;
      esq.appendChild(l);
    }
    t.bolas.forEach(([tipo, x, y, w], i) => {
      const b = document.createElement("div");
      b.className = `item bola ${tipo}`;
      b.style.animationDelay = -(i * 1.1 + k * 0.5) + "s";
      colocar(b, x, y, w, arriba);
      esq.appendChild(b);
    });
    t.estrellas.forEach(([x, y, w], i) => {
      const s = document.createElement("div");
      s.className = "item estrella";
      s.style.animationDelay = -(i * 0.9 + k * 0.4) + "s";
      colocar(s, x, y, w, arriba);
      esq.appendChild(s);
    });
    decor.appendChild(esq);
  });

  // luces por los cuatro bordes
  const colores = ["#ffd24d", "#ff5b4a", "#7be08f", "#ffd24d", "#ffb347"];
  let n = 0;
  const luz = (x, y) => {
    const d = document.createElement("span");
    d.className = "luz";
    d.style.left = x + "%";
    d.style.top = y + "%";
    d.style.setProperty("--l", colores[n % colores.length]);
    d.style.animationDelay = -((n * 0.37) % 1.9) + "s";
    decor.appendChild(d);
    n++;
  };
  for (let i = 0, x = 24; x <= 76; i++, x += 5.2) {
    const o = 2.6 + 1.8 * Math.sin(i * 1.3);
    luz(x, o);          // arriba
    luz(x, 100 - o);    // abajo
    luz(o, x);          // izquierda
    luz(100 - o, x);    // derecha
  }
}
construirMarco();


/* =====================================================
   PUEBLITO: ventanas con luz, letrero y nieve de fondo
   ===================================================== */
function dibujarVentanas() {
  document.querySelectorAll("[data-ventanas]").forEach((g) => {
    const [xs, ys, w0] = g.dataset.ventanas.split("|");
    const w = parseFloat(w0) || 14;
    const h = (w * 20) / 14;
    const postigos = g.hasAttribute("data-postigos");
    let s = "";
    xs.split(",").forEach((xx) => ys.split(",").forEach((yy) => {
      const x = parseFloat(xx), y = parseFloat(yy);
      if (postigos) {
        const sw = w * 0.4;
        s += `<rect x="${x - w / 2 - 1.6}" y="${y - 1.6}" width="${w + 3.2}" height="${h + 3.2}" fill="#f6efe0"/>`;
        s += `<rect x="${x - w / 2 - 1.6 - sw}" y="${y - 1}" width="${sw}" height="${h + 2}" fill="#2f7d4f" stroke="#1b4a2f" stroke-width=".7"/>`;
        s += `<rect x="${x + w / 2 + 1.6}" y="${y - 1}" width="${sw}" height="${h + 2}" fill="#2f7d4f" stroke="#1b4a2f" stroke-width=".7"/>`;
      }
      s += `<use href="#ven" class="v" x="${x - w / 2}" y="${y}" width="${w}" height="${h}" style="animation-delay:${(-Math.random() * 5).toFixed(2)}s"/>`;
    }));
    g.innerHTML = s;
  });
  // el letrero se ajusta si el nombre es largo
  const rot = $("#rotulo");
  if (rot && CONFIG.Casa.length > 7) rot.setAttribute("font-size", Math.max(7, 13 * 7 / CONFIG.Casa.length).toFixed(1));
}
dibujarVentanas();

const fondo = $("#nieve-fondo");
const fctx = fondo.getContext("2d");
let fcopos = [];
let fcorriendo = false;
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");

function ajustarFondo() {
  const d = window.devicePixelRatio || 1;
  fondo.width = innerWidth * d;
  fondo.height = innerHeight * d;
  fctx.setTransform(d, 0, 0, d, 0, 0);
}
addEventListener("resize", () => { if (fcorriendo) ajustarFondo(); });

function crearCopos() {
  const n = Math.max(45, Math.min(150, Math.round(innerWidth / 9)));
  fcopos = Array.from({ length: n }, () => {
    const prof = Math.random();                       // 0 = lejos, 1 = cerca
    return {
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: 0.7 + prof * 2.8, vy: 0.35 + prof * 1.3, vx: 0.2 + prof * 0.5,
      a: 0.35 + prof * 0.55, fase: Math.random() * 6.28,
    };
  });
}

function dibujarCopos(dt) {
  fctx.clearRect(0, 0, innerWidth, innerHeight);
  for (const c of fcopos) {
    c.y += c.vy * dt;
    c.fase += 0.02 * dt;
    c.x += Math.sin(c.fase) * c.vx * dt;
    if (c.y > innerHeight + 5) { c.y = -5; c.x = Math.random() * innerWidth; }
    if (c.x < -5) c.x = innerWidth + 5;
    if (c.x > innerWidth + 5) c.x = -5;
    fctx.fillStyle = `rgba(255,255,255,${c.a})`;
    fctx.beginPath();
    fctx.arc(c.x, c.y, c.r, 0, 6.283);
    fctx.fill();
  }
}

function iniciarNieveFondo() {
  fondo.style.display = "block";
  ajustarFondo();
  if (!fcopos.length) crearCopos();
  if (sinMovimiento.matches) { dibujarCopos(0); return; }
  if (fcorriendo) return;
  fcorriendo = true;
  let ultimo = performance.now();
  (function cuadro(t) {
    if (!fcorriendo) return;
    const dt = Math.min((t - ultimo) / 16.7, 3);
    ultimo = t;
    dibujarCopos(dt);
    requestAnimationFrame(cuadro);
  })(ultimo);
}

function pararNieveFondo() {
  fcorriendo = false;
  fondo.style.display = "none";
}

iniciarNieveFondo();


/* =====================================================
   DÍA 24 — EL SOBRE
   Se muestra dentro del mismo cuadro (marco) de los demás regalos.
   Se rasga la tira de arriba, sale la carta y se lee.
   Todo se dibuja con código: no hace falta tocar index.html ni style.css.
   ===================================================== */
const S24 = { montado: false, rasgado: false, p: 0, agarrado: false, movido: false, el: null };
const S24_CLAVE = "adviento_sobre24_" + CONFIG.anio;

const S24_CSS = `
#s24-brillos{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:6}
.marco-contenido.s24-modo{padding:6px 8px 8px}
.s24-modo .regalo-titulo{display:none}
.s24-modo .regalo-dia{margin-bottom:2px}
.regalo-cuerpo.s24-cuerpo{container-type:size;justify-content:center;overflow:hidden}
.s24-escena{--w:min(100cqw,calc((100cqh - 40px)/.667));flex:none;width:var(--w);padding-top:0;text-align:center;transition:width .9s ease,padding-top .9s ease}
.s24-escena.rasgado{--w:min(100cqw,calc((100cqh - 40px)/.86));padding-top:calc(var(--w)*.19)}
.s24-escena.ya{transition:none}
.s24-escena *{box-sizing:border-box}
.s24-sobre{position:relative;width:100%;aspect-ratio:3/2;container-type:inline-size;filter:drop-shadow(0 8px 10px rgba(0,0,0,.4))}
.s24-sobre.primera{animation:s24-pulso 1.6s ease-in-out 5}
@keyframes s24-pulso{0%,100%{filter:drop-shadow(0 8px 10px rgba(0,0,0,.4)) drop-shadow(0 0 4px rgba(255,214,102,.35))}
  50%{filter:drop-shadow(0 8px 10px rgba(0,0,0,.4)) drop-shadow(0 0 18px rgba(255,200,80,1))}}
.s24-dentro{position:absolute;inset:0;background:linear-gradient(#3b2616,#5a3c24);border-radius:3px}
.s24-asoma{position:absolute;left:6%;width:88%;top:18%;height:80%;border-radius:3px;border:0;padding:0;cursor:default;
  background:#e9d0ae;box-shadow:0 -2px 8px rgba(0,0,0,.25);transition:top 1s cubic-bezier(.2,.85,.25,1);overflow:hidden;display:flex;justify-content:center;align-items:flex-start}
.s24-asoma::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(to bottom,transparent 0 5.2cqw,rgba(60,38,24,.45) 5.2cqw calc(5.2cqw + 1px));margin-top:11cqw}
.s24-asoma span{position:relative;display:block;margin-top:3cqw;font:700 4.6cqw Caveat,"Segoe Script",cursive;color:#7a3322}
.s24-sobre.rasgado .s24-asoma{top:-24%;cursor:pointer}
.s24-sobre.rasgado .s24-asoma:hover,.s24-sobre.rasgado .s24-asoma:focus-visible{top:-27%;outline:none}
.s24-sobre.ya .s24-asoma{transition:none}
.s24-frente{position:absolute;inset:0}
.s24-arte{position:absolute;inset:0;width:100%;height:100%;display:block}
.s24-et{display:block;font:700 2.5cqw "DM Sans",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#5a3a20;text-align:left}
.s24-nom{display:block;font:700 5.3cqw/1.2 Caveat,"Segoe Script",cursive;color:#3d2314;border-bottom:1px solid rgba(61,35,20,.6);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left;min-height:1.2em}
.s24-para{position:absolute;left:7%;top:23%;width:47%}
.s24-de{position:absolute;left:7%;top:42%;width:47%}
.s24-rosa{position:absolute;left:10%;top:62%;width:19%;aspect-ratio:1;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))}
.s24-rosa svg,.s24-postal svg{width:100%;height:100%;display:block}
.s24-postal{position:absolute;right:6%;top:25%;width:41%;margin:0;padding:1.6cqw;background:#fbf6ea;transform:rotate(4deg);
  box-shadow:0 3px 8px rgba(0,0,0,.35);aspect-ratio:3/2}
.s24-postal::before{content:"";position:absolute;top:-2.6cqw;left:50%;width:15cqw;height:5cqw;margin-left:-7.5cqw;transform:rotate(-3deg);
  background:rgba(255,236,170,.78);box-shadow:0 1px 2px rgba(0,0,0,.2)}
.s24-postal img{width:100%;height:100%;object-fit:cover;display:block;background:#d8c3a1}
.s24-postal.vacia img{display:none}
.s24-postal.vacia{background:repeating-linear-gradient(45deg,#fbf6ea 0 2.5cqw,#f3e7cc 2.5cqw 5cqw)}
.s24-tira{position:absolute;left:0;top:0;width:100%;height:15.5%;touch-action:none;cursor:grab;
  background:linear-gradient(#cfa673,#bb925f);border-bottom:2px dashed rgba(70,42,22,.55);z-index:2}
.s24-tira::before{content:"";position:absolute;inset:-12px 0}
.s24-tira.tirando{cursor:grabbing}
.s24-oreja{position:absolute;left:0;top:0;height:100%;width:24%;border:0;background:transparent;color:#5a3a20;
  font:700 4.4cqw "DM Sans",sans-serif;letter-spacing:.04em;cursor:grab;display:flex;align-items:center;justify-content:center;gap:1.2cqw}
.s24-oreja i{font-style:normal;display:inline-block;animation:s24-flecha 1.1s ease-in-out infinite}
@keyframes s24-flecha{0%,100%{transform:translateX(0)}50%{transform:translateX(1.8cqw)}}
.s24-tira.tirando .s24-oreja{opacity:0}
.s24-rota{position:absolute;left:0;top:0;width:100%;height:15.5%;display:none;pointer-events:none;z-index:3;
  background:linear-gradient(#d8b07d,#c19962);box-shadow:0 2px 4px rgba(0,0,0,.35)}
.s24-rota.vuela{transition:transform .8s cubic-bezier(.4,0,.8,.6),opacity .8s ease;transform:translate(-40%,-260%) rotate(-50deg)!important;opacity:0}
.s24-brillo{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:5;border-radius:3px}
.s24-sobre.primera .s24-brillo::before{content:"";position:absolute;top:-10%;bottom:-10%;width:30%;left:-40%;
  background:linear-gradient(105deg,transparent 15%,rgba(255,248,210,.9) 50%,transparent 85%);mix-blend-mode:soft-light;animation:s24-barrido 2.4s ease-in-out .4s 4}
@keyframes s24-barrido{from{left:-40%}to{left:120%}}
.s24-aviso{margin:8px 0 0;color:#6b2a2a;font:500 13px/1.3 "DM Sans",sans-serif;min-height:1.3em}
/* —— la carta: se abre grande, por encima del marco —— */
.s24-carta{position:fixed;inset:0;z-index:5;display:none;align-items:center;justify-content:center;padding:10px;background:rgba(12,5,7,.7)}
.s24-carta.abierta{display:flex;animation:s24-sube .6s cubic-bezier(.2,.9,.2,1) both}
.s24-carta.guardando{display:flex;animation:s24-baja .5s cubic-bezier(.5,0,.8,.4) both}
@keyframes s24-sube{from{transform:translateY(22vh) scale(.4);opacity:0}to{transform:none;opacity:1}}
@keyframes s24-baja{from{transform:none;opacity:1}to{transform:translateY(22vh) scale(.4);opacity:0}}
.s24-hoja{position:relative;width:min(95vw,620px,calc(92vh*.8));height:min(93vh,880px);container-type:size;overflow:hidden;border-radius:5px;color:#3a2418;
  box-shadow:0 26px 70px rgba(0,0,0,.65),0 0 0 1px rgba(90,58,30,.35);background-color:#e5c9a5;
  background-image:radial-gradient(ellipse at 18% 6%,rgba(255,255,255,.5),transparent 50%),radial-gradient(ellipse at 85% 60%,rgba(128,84,44,.22),transparent 58%),
   repeating-linear-gradient(112deg,rgba(120,80,40,.06) 0 2px,transparent 2px 10px),repeating-linear-gradient(38deg,rgba(255,255,255,.1) 0 3px,transparent 3px 13px);
  --fs:clamp(17px,6.2cqw,30px);--lh:calc(var(--fs)*1.55)}
.s24-hoja::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:2;background:radial-gradient(ellipse at 50% 45%,transparent 58%,rgba(110,66,28,.3))}
.s24-scroll{position:absolute;inset:0;overflow-y:auto;padding:22cqw 9cqw 22cqw;-webkit-overflow-scrolling:touch;text-align:left;
  scrollbar-width:thin;scrollbar-color:rgba(122,60,40,.45) transparent}
.s24-scroll::-webkit-scrollbar{width:7px}
.s24-scroll::-webkit-scrollbar-track{background:transparent}
.s24-scroll::-webkit-scrollbar-thumb{background:rgba(122,60,40,.4);border-radius:4px}
.s24-ico-sobre{position:absolute;top:3cqw;left:3.5cqw;width:22cqw;transform:rotate(-12deg);z-index:3;pointer-events:none}
.s24-ico-cor{position:absolute;top:3cqw;right:15cqw;width:12cqw;z-index:3;pointer-events:none}
.s24-ico-sobre svg,.s24-ico-cor svg,.s24-rosa-fin svg{display:block;width:100%;height:auto}
.s24-x{position:absolute;top:2.4cqw;right:2.4cqw;width:max(38px,9cqw);height:max(38px,9cqw);border-radius:50%;border:1.5px solid rgba(58,36,24,.6);
  background:rgba(255,248,235,.75);color:#3a2418;font:400 max(24px,7cqw)/1 "DM Sans",sans-serif;cursor:pointer;z-index:4;padding:0}
.s24-x:hover{background:#fff8eb}
.s24-donde{margin:0 0 3cqw;text-align:right;font:700 calc(var(--fs)*.85)/1.3 Caveat,"Segoe Script",cursive;color:#4a2c1c}
.s24-renglones{font:500 var(--fs)/var(--lh) Caveat,"Segoe Script",cursive;white-space:pre-wrap;word-break:break-word;
  background-image:repeating-linear-gradient(to bottom,transparent 0 calc(var(--lh) - 1px),rgba(40,24,16,.72) calc(var(--lh) - 1px) var(--lh));background-attachment:local;min-height:calc(100cqh - 50cqw)}
.s24-asunto{font-weight:700;color:#7a2a1e}
.s24-rosa-fin{position:absolute;left:3.5cqw;bottom:3cqw;width:21cqw;z-index:3;pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
@media (prefers-reduced-motion:reduce){.s24-sobre.primera,.s24-oreja i,.s24-sobre.primera .s24-brillo::before{animation:none}}
`;

const S24_ROSA = `<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M36 60C20 60 10 46 14 30C26 34 36 44 40 56Z" fill="#3f9a4f" stroke="#256b34" stroke-width="1.2"/>
  <path d="M62 66C80 70 92 60 90 44C76 46 66 54 60 62Z" fill="#2f8a45" stroke="#1f6330" stroke-width="1.2"/>
  <circle cx="50" cy="50" r="30" fill="#e5483c"/>
  <path d="M50 22A28 28 0 1 1 22 50A22 22 0 0 1 50 28A17 17 0 1 1 33 50A12 12 0 0 1 50 38A8 8 0 1 1 42 50A4.5 4.5 0 0 1 50 45.5" fill="none" stroke="#a92118" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="50" cy="50" r="30" fill="none" stroke="#b8281f" stroke-width="1.6"/>
</svg>`;

const S24_SOBRECITO = `<svg viewBox="0 0 120 84" aria-hidden="true">
  <rect x="4" y="12" width="112" height="68" rx="3" fill="#e9e6df" stroke="#b9b4a8" stroke-width="1.5"/>
  <path d="M4 14L60 52L116 14" fill="#dcd8cf" stroke="#b9b4a8" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M4 80L50 42M116 80L70 42" stroke="#c9c4b8" stroke-width="1.2" fill="none"/>
  <circle cx="60" cy="50" r="10" fill="#b8402e" stroke="#8d2b1d" stroke-width="1.5"/>
  <path d="M60 41C56 33 52 30 50 24M60 41C60 32 62 28 64 22M60 41C66 34 70 32 74 30" stroke="#b9a98a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</svg>`;

const S24_CORAZON = `<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M50 94C18 70 6 50 6 32C6 17 17 8 30 8C39 8 46 13 50 21C54 13 61 8 70 8C83 8 94 17 94 32C94 50 82 70 50 94Z" fill="#d4533b"/>
  <path d="M22 26C24 18 32 14 38 17" stroke="#ec8a72" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
</svg>`;

/* El frente del sobre: papel kraft con pliegues en diagonal */
const S24_ARTE = `<svg class="s24-arte" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
  <defs><linearGradient id="s24k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9a171"/><stop offset="1" stop-color="#ad8453"/></linearGradient></defs>
  <rect width="300" height="200" fill="url(#s24k)"/>
  <polygon points="0,200 0,96 300,200" fill="#bd9460"/>
  <polygon points="300,0 300,200 172,200 300,70" fill="#a37a4b"/>
  <polygon points="0,96 300,200 300,168 0,70" fill="#b58b58" opacity=".85"/>
  <path d="M0 96L300 200M300 70L172 200M0 70L300 168" stroke="#6e4c2b" stroke-opacity=".55" stroke-width="1.1" fill="none"/>
  <path d="M0 96L300 200" stroke="#e2c394" stroke-opacity=".55" stroke-width="1.1" fill="none" transform="translate(0 2)"/>
</svg>`;

const S24_ZZ = [0, 1.4, -1.2, 1.8, -1.6, 1.1, -1.3, 1.6, -0.9];       // dientes del rasgado

/* Una sola vez: estilos, letra manuscrita, lienzo de brillos y tecla Escape */
function s24Montar() {
  if (S24.montado) return;
  S24.montado = true;
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap";
  document.head.appendChild(l);
  const st = document.createElement("style");
  st.textContent = S24_CSS;
  document.head.appendChild(st);
  const cv = document.createElement("canvas");
  cv.id = "s24-brillos";
  cv.setAttribute("aria-hidden", "true");
  $("#modal-regalo").appendChild(cv);
  // Escape: si la carta está abierta, primero se guarda en el sobre
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !S24.el || !S24.el.carta.classList.contains("abierta")) return;
    e.stopPropagation();
    s24GuardarCarta();
  }, true);
}

/* Se llama desde mostrarRegalo: quita lo del sobre cuando se abre otro regalo */
function s24Limpiar(cuerpo) {
  const cont = cuerpo.parentElement;
  cont.classList.remove("s24-modo");
  cuerpo.classList.remove("s24-cuerpo");
  document.querySelectorAll(".s24-carta").forEach((e) => e.remove());
  S24.el = null;
}

function s24Render(cuerpo, r, primera) {
  s24Montar();
  const cont = cuerpo.parentElement;
  cont.classList.add("s24-modo");
  cuerpo.classList.add("s24-cuerpo");

  // borde de arriba del sobre (rasgado): queda tapado por la tira hasta que se rasga
  const dientes = Array.from({ length: 26 }, (_, i) => `${(i * 100 / 25).toFixed(1)}% ${(14.2 + (((i * 37) % 7) - 3) * 0.55).toFixed(2)}%`);
  const recorte = `polygon(${dientes.join(",")},100% 100%,0% 100%)`;

  cuerpo.innerHTML = `
    <div class="s24-escena">
      <div class="s24-sobre">
        <div class="s24-dentro"></div>
        <button type="button" class="s24-asoma" tabindex="-1" aria-label="Sacar la carta y leerla"><span>Para ti ♥</span></button>
        <div class="s24-frente" style="clip-path:${recorte}">
          ${S24_ARTE}
          <div class="s24-para"><span class="s24-et">Para:</span><span class="s24-nom"></span></div>
          <div class="s24-de"><span class="s24-et">De:</span><span class="s24-nom"></span></div>
          <div class="s24-rosa">${S24_ROSA}</div>
          <figure class="s24-postal"><img alt="Postal"></figure>
        </div>
        <div class="s24-tira"><button type="button" class="s24-oreja" aria-label="Rasgar el sobre"><i>&#10140;</i>rasga</button></div>
        <div class="s24-rota"></div>
        <div class="s24-brillo"></div>
      </div>
      <p class="s24-aviso" aria-live="polite"></p>
    </div>`;

  const carta = document.createElement("section");
  carta.className = "s24-carta";
  carta.setAttribute("role", "dialog");
  carta.setAttribute("aria-label", "Carta");
  carta.innerHTML = `
    <div class="s24-hoja">
      <div class="s24-ico-sobre">${S24_SOBRECITO}</div>
      <div class="s24-ico-cor">${S24_CORAZON}</div>
      <button type="button" class="s24-x" aria-label="Guardar la carta en el sobre">&times;</button>
      <div class="s24-scroll">
        <p class="s24-donde"></p>
        <div class="s24-renglones"><span class="s24-asunto"></span>\n<span class="s24-msg"></span></div>
      </div>
      <span class="s24-rosa-fin">${S24_ROSA}</span>
    </div>`;
  $("#modal-regalo").appendChild(carta);
  carta.addEventListener("click", (e) => { if (e.target === carta) s24GuardarCarta(); });   // tocar fuera de la hoja también la guarda

  const q = (s) => cuerpo.querySelector(s);
  const el = S24.el = {
    escena: q(".s24-escena"), sobre: q(".s24-sobre"), tira: q(".s24-tira"), rota: q(".s24-rota"),
    aviso: q(".s24-aviso"), asoma: q(".s24-asoma"), carta,
  };

  q(".s24-para .s24-nom").textContent = r.para || "";
  q(".s24-de .s24-nom").textContent = r.de || "";
  carta.querySelector(".s24-asunto").textContent = r.asunto ? `Asunto: ${r.asunto}` : "";
  carta.querySelector(".s24-msg").textContent = r.texto || "";
  carta.querySelector(".s24-donde").textContent = [r.lugar, r.fecha, r.anio].filter(Boolean).join("  ·  ");

  const postal = q(".s24-postal"), img = postal.querySelector("img");
  postal.classList.toggle("vacia", !r.postal);
  img.onerror = () => postal.classList.add("vacia");
  if (r.postal) img.src = r.postal;

  /* rasgar arrastrando la tira */
  const { sobre, tira } = el;
  tira.addEventListener("pointerdown", (e) => {
    if (S24.rasgado) return;
    const b = sobre.getBoundingClientRect();
    if (Math.abs(e.clientX - (b.left + S24.p * b.width)) > 80) return;   // hay que agarrar justo donde se rasga
    S24.agarrado = true;
    S24.movido = false;
    tira.classList.add("tirando");
    try { tira.setPointerCapture(e.pointerId); } catch {}
    e.preventDefault();
  });
  tira.addEventListener("pointermove", (e) => {
    if (!S24.agarrado || S24.rasgado) return;
    const b = sobre.getBoundingClientRect();
    const nuevo = (e.clientX - b.left) / b.width;
    if (nuevo > S24.p) {
      S24.movido = true;
      S24.p = Math.min(1, nuevo, S24.p + 0.2);
      s24Pintar(S24.p);
      if (S24.p >= 0.96) s24Completar();
    }
  });
  const soltar = () => { S24.agarrado = false; tira.classList.remove("tirando"); };
  tira.addEventListener("pointerup", soltar);
  tira.addEventListener("pointercancel", soltar);
  // un toque (o Enter / espacio) en la flecha también rasga, para quien no pueda arrastrar
  // (el click se escucha en la tira entera: al agarrarla, el navegador envía el click a ella y no a la flecha)
  tira.addEventListener("click", () => { if (!S24.movido && !S24.rasgado) s24AutoRasgar(); });

  /* leer la carta / guardarla en el sobre */
  el.asoma.addEventListener("click", () => { if (S24.rasgado) s24AbrirCarta(); });
  carta.querySelector(".s24-x").addEventListener("click", s24GuardarCarta);

  // ¿ya estaba rasgado de otra vez?
  let yaRasgado = false;
  try { yaRasgado = localStorage.getItem(S24_CLAVE) === "rasgado"; } catch {}
  S24.rasgado = false; S24.p = 0; S24.agarrado = false;
  if (yaRasgado) {
    s24Completar(true);
  } else {
    el.aviso.textContent = "Desliza la tira para rasgar el sobre";
  }

  sobre.classList.toggle("primera", !!primera);
  if (primera) {
    setTimeout(() => sobre.classList.remove("primera"), 9500);
    setTimeout(() => s24Brillos("lluvia"), 250);
  }
}

function s24Pintar(p) {
  const { tira, rota } = S24.el;
  if (p <= 0) { tira.style.clipPath = ""; rota.style.display = "none"; return; }
  const pc = p * 100;
  const pts = S24_ZZ.map((o, i) => `${Math.max(0, pc + o).toFixed(2)}% ${(i * 100 / (S24_ZZ.length - 1)).toFixed(1)}%`).join(",");
  tira.style.clipPath = `polygon(${pts},100% 100%,100% 0%)`;
  rota.style.display = "block";
  rota.style.clipPath = `polygon(0% 0%,${pts},0% 100%)`;
  rota.style.transformOrigin = `${pc}% 100%`;
  rota.style.transform = `translateY(${(-p * 12).toFixed(1)}%) rotate(${(p * 16).toFixed(1)}deg)`;
}

function s24AutoRasgar() {
  const ini = performance.now(), desde = S24.p, dur = 1000, el = S24.el;
  S24.movido = true;
  (function paso(t) {
    if (S24.el !== el) return;                       // se cerró el regalo
    const k = Math.min(1, (t - ini) / dur);
    S24.p = desde + (1 - desde) * (k * k * (3 - 2 * k));
    s24Pintar(Math.min(S24.p, 0.99));
    if (k < 1) requestAnimationFrame(paso); else s24Completar();
  })(ini);
}

function s24Completar(sinAnimacion) {
  if (S24.rasgado || !S24.el) return;
  S24.rasgado = true;
  S24.p = 1;
  try { localStorage.setItem(S24_CLAVE, "rasgado"); } catch {}
  const { escena, sobre, tira, rota, aviso, asoma } = S24.el;
  tira.style.display = "none";
  if (sinAnimacion) {
    rota.style.display = "none";
    sobre.classList.add("ya");
    escena.classList.add("ya");
  } else {
    rota.classList.add("vuela");
    setTimeout(() => { rota.style.display = "none"; }, 850);
    s24Brillos("rafaga");
  }
  sobre.classList.add("rasgado");
  escena.classList.add("rasgado");
  asoma.tabIndex = 0;
  aviso.textContent = "Toca la carta para leerla";
  if (!sinAnimacion) setTimeout(() => { if (S24.el && S24.el.asoma === asoma) asoma.focus({ preventScroll: true }); }, 1100);
}

function s24AbrirCarta() {
  const { carta } = S24.el;
  carta.classList.remove("guardando");
  carta.classList.add("abierta");
  carta.querySelector(".s24-scroll").scrollTop = 0;
  carta.querySelector(".s24-x").focus({ preventScroll: true });
}

function s24GuardarCarta() {
  if (!S24.el) return;
  const { carta, asoma } = S24.el;
  if (!carta.classList.contains("abierta")) return;
  carta.classList.remove("abierta");
  carta.classList.add("guardando");       // la carta baja de vuelta al sobre; la música sigue sonando
  setTimeout(() => {
    carta.classList.remove("guardando");
    if (S24.el && S24.el.asoma === asoma) asoma.focus({ preventScroll: true });
  }, 480);
}

/* ----- Brillos dorados ----- */
const s24Parts = [];
let s24Activo = false, s24Hasta = 0;

function s24Brillos(tipo) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = $("#s24-brillos");
  if (!cv) return;
  const c = cv.getContext("2d");
  const d = window.devicePixelRatio || 1;
  cv.width = innerWidth * d; cv.height = innerHeight * d;
  c.setTransform(d, 0, 0, d, 0, 0);
  const cols = ["#fff6c9", "#ffd75e", "#ffffff", "#f6b73c", "#ffe9a0"];
  const ahora = performance.now();
  if (tipo === "lluvia") s24Hasta = Math.max(s24Hasta, ahora + 4200);
  else if (S24.el) {
    const b = S24.el.sobre.getBoundingClientRect();
    for (let i = 0; i < 110; i++) {
      const a = Math.random() * 6.283, v = 2 + Math.random() * 7;
      s24Parts.push({ x: b.left + b.width / 2, y: b.top + b.height * 0.1, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, g: 0.12,
        r: 2 + Math.random() * 5, fase: Math.random() * 6.28, col: cols[i % cols.length], vida: 70 + Math.random() * 70 });
    }
  }
  if (s24Activo) return;
  s24Activo = true;
  let ultimo = ahora;
  (function cuadro(t) {
    const dt = Math.min((t - ultimo) / 16.7, 3);
    ultimo = t;
    c.clearRect(0, 0, innerWidth, innerHeight);
    if (t < s24Hasta) {
      const n = Math.max(1, Math.round(innerWidth / 260));
      for (let i = 0; i < n; i++) {
        s24Parts.push({ x: Math.random() * innerWidth, y: -10, vx: (Math.random() - 0.5) * 0.6, vy: 0.8 + Math.random() * 1.6, g: 0,
          r: 2 + Math.random() * 4.5, fase: Math.random() * 6.28, col: cols[(Math.random() * cols.length) | 0], vida: 260 });
      }
    }
    for (let i = s24Parts.length - 1; i >= 0; i--) {
      const p = s24Parts[i];
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.fase += 0.2 * dt; p.vida -= dt;
      if (p.vida <= 0 || p.y > innerHeight + 12) { s24Parts.splice(i, 1); continue; }
      const brillo = 0.45 + 0.55 * Math.abs(Math.sin(p.fase));
      c.globalAlpha = Math.min(1, p.vida / 40) * brillo;
      c.fillStyle = p.col; c.shadowColor = "#ffd75e"; c.shadowBlur = 8;
      c.save(); c.translate(p.x, p.y); c.rotate(p.fase * 0.3); c.beginPath();
      for (let k = 0; k < 8; k++) { const rr = k % 2 ? p.r * 0.28 : p.r; const a = k * Math.PI / 4; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      c.closePath(); c.fill(); c.restore();
    }
    c.globalAlpha = 1;
    if (s24Parts.length || t < s24Hasta) requestAnimationFrame(cuadro);
    else { s24Activo = false; c.clearRect(0, 0, innerWidth, innerHeight); }
  })(ultimo);
}
