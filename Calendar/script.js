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
  /* 1  */ { tipo: "mixto", src: "cafe.jpg", texto: "Lindo Diciembre 🫶. \nPodemos comenzar con un café, no olvides pedirmelo Mente de Tiburón." },
  /* 2  */ { tipo: "mixto", src: "chimenea.gif", titulo: "La mejor Patrona", texto: "Me encanta cómo contigo todo es natural y podemos hablar y hasta llegar a reflexionar muchas cosas, se siente tan calido que puedo llegar a hablar horas contigo ❤️." },
  /* 3  */ { tipo: "mixto", src: "rosas.jpg", titulo: "Un Presente", texto: "Te ganaste este regalo! Puedes canjearlo cuando nos veamos 🥰" },
  /* 4  */ { tipo: "mixto", titulo: "Otro Presente", src: "medias.jpg", texto: "Estas muy afortunada! ✨ Puedes canjearlo para ir a la par" },
  /* 5  */ { tipo: "mixto", titulo: "Para recordarte que eres una gran persona 🫶❤️", src: "perrito.gif", texto: "Llegaras muy lejos Mente de Tiburón jamás dudes de eso" },
  /* 6  */ { tipo: "mixto", titulo: "✨Hoy es el diaaa!!!✨", src: "amigos.jpg", texto: "Este día te lo dedico a tí 🫶❤️ espero que te guste!! \nSin importar que suceda, eres de las personas mas bonitas que he podido conocer" },
  /* 7  */ { tipo: "mixto", titulo: "Mente de Tiburón 🦈 ", src: "CEO.jpg", texto: "Dicen que los tiburones nunca dejan de avanzar, y creo que algo de eso tienes tú! Esa cabeza tuya, tus ideas y esa manera tan particular que tienes de ver las cosas me darán la razón de que algún día estarás en lo más alto. \nSigue siendo esa persona tan increíble ❤️" },
  /* 8  */ { tipo: "mixto", titulo: "Una dulce construcción 🍪", src: "casa.gif", texto: "Era obvio que un día no bastaría para hacer todas las cosas que quedamos \nPor eso aún puedes reclamar otro día para poder hacer las cosas que nos faltaron, así como costruir una casita de jengibre ❤️✨" },
  /* 9  */ { tipo: "mixto", src: "9.jpg", titulo: "Palabras de un subdito JAJA ❤️", texto: "Espero que nunca te falten motivos para sonreír y personas que te recuerden lo increíble que eres. A veces uno coincide con personas que hacen más bonitos los días sin siquiera proponérselo, y me alegra mucho que tú seas una de ellas. 🫶🏻" },
  /* 10 */ { tipo: "mixto", titulo: "Otro Regalo 🎁", src: "10.jpg", texto: "Mente de Tiburón, estas de suerte te topaste con este presente 🫶🏻 no olvides canjearlo la proxima que nos veamos" },
  /* 11 */ { tipo: "mixto", src: "11.gif", titulo: "Otra cosa mas que podemos hacer 📝", texto: "No pudimos sacar los prohibidos asi que la proxima podemos sacar los navideños 🎄🕺 JAJAJA", musica: "navidad.mp3" },
  /* 12 */ { tipo: "texto", titulo: "Fallos técnicos 🔧🥺", texto: "Se presentaron fallos el día de hoy, por las molestias presentadas a cambio podra escoger una opción", pregunta: "¿Qué te gustaria hacer nuestra próxima cita? 🫶🏻❤️", opciones: [
    { texto: "Hacer un Picnic 🧺☀️",  imagen: "picnic.jpg",  mensaje: "Va ya llevare todo! 🫶🏻😄" },
    { texto: "Un combate 1 a 1 🥊💥", imagen: "fight.jpg", mensaje: "Uyyy no tendras la minima oportunidad!! 👊🫶🏻" },
    { texto: "Ver una peli en el cine 🎞️🍿", imagen: "cine.jpg",   mensaje: "Ahí vemos quien come mas canguil 🫶🏻😌" },] },
  /* 13 */ { tipo: "mixto", src: "caramelo.jpg", titulo: "Ya una semana 🥺", texto: "Sigo sin creer que ya ha pasado una semana desde que nos vimos Mente de Tiburón 🫶🏻❤️ \nEspero poder estar juntos otra vez, me lo pasé genial a tu lado. \nHasta eso un abrazote con cariño!! y una fundita de caramelos. 😌🍬" },
  /* 14 */ { tipo: "texto", titulo: "Día de prueba 📝", texto: "Lo sé, lo sé, es feo una prueba sorpresa 🫠 pero tiene su lado bueno!! Si respondes bien podrás llevarte un premio 🏆 \n¿Qué crees que es lo que más me gusta de mi Patrona? ❤️ psdt: El premio es sorpresa!", opciones: [
    { texto: "Sus ojos, todos bellos y hermosos!!✨",  imagen: "mal.jpg",  mensaje: "Aunque si son ojos muy bonitos, no es lo que me llamo la atención sobre mi Patrona 🫶🏻😌" },
    { texto: "Su risa y sonrisa toda radiante 🫶🏻❤️", imagen: "mal.jpg", mensaje: "Uyyy aunque si me quedo muy flipado, no es lo que más me gusta 🫶🏻😌" },
    { texto: "Su forma de pensar y ver las cosas 🤔", imagen: "ok.gif",   mensaje: "SIII!! es lo que más me gusta, desde que la conoci he aprendido a ver muchas cosas de diferente perspectiva 🫶🏻" },] },
  /* 15 */ { tipo: "mixto", titulo: "Con cariño 🫶🏻", src: "cora.jpg", texto: "De todas las personas que existen en el mundo, sigo sin creer que me topara contigo, quiza no fue en el mejor momento pero aun así soy feliz porque pude conocer y tener lindos sentimientos por alguien! Eres una persona increble!!! 🥰\Siempre contaras con mi amistad Mente de tiburón" },
  /* 16 */ { tipo: "mixto", titulo: "Espiritu Navideño 🎄", texto: "Puedes creer que ya faltan menos de dos semanas para Navidad Mente de Tiburón!!!! Yo ya voy a empezar a usar las medias navideñas JAJAJA 🎅", src: "16.gif"},
  /* 17 */ { tipo: "mixto", titulo: "Chiste navideño malo del día 🎄", texto: "¿Qué le dijo un muñeco de nieve a otro?\n\n— Qué raro, huele a zanahoria 🥕⛄\n\n(Sí, me demoré en escribirlo. No, no me arrepiento.)", src: "17.jpg"},
  /* 18 */ { tipo: "mixto", titulo: "Ya tienes pensado que pedirle a Santa? 🎅", texto: "Quedan pocos días Mente de Tiburón!!! Ya sabes que pedir para esta navidad? 🤔 O porque eres chaparrita Santa te llevará al Polo Norte para que le ayudes con los demás Duendes 🛷🎁🎅 JAJAJA ", src: "18.gif" },
  /* 19 */ { tipo: "mixto", titulo: "Así es como te veo!! 🫶🏻", texto: "En la noche de la lluvia de estrellas 🌠 que no pude ver por la contaminación en la ciudad 🌆 JAJA. \nLa mañana siguiente apenas en el cielo se veia está estrella.✨ \nY lo primero que se me vino a la mente fue tomar una foto 📸 JAJA, pero también que en el cielo existen millones de millones de estrellas sin embargo para mí solo hay una que brilla más que las demás y la puedo admirar. \nEn fin JAJA así es tu brillo para mí Mente de Tiburón 🫶🏻❤️", src: "19.jpg"},
  /* 20 */ { tipo: "texto", titulo: "Regalo 20", texto: "Escribe aquí tu mensaje." },
  /* 21 */ { tipo: "texto", titulo: "Regalo 21", texto: "Escribe aquí tu mensaje." },
  /* 22 */ { tipo: "texto", titulo: "Regalo 22", texto: "Escribe aquí tu mensaje." },
  /* 23 */ { tipo: "texto", titulo: "Regalo 23", texto: "Escribe aquí tu mensaje." },
  /* 24 */ { tipo: "texto", titulo: "El gran día", texto: "Escribe aquí el mensaje final." },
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
      .filter((k) => k.startsWith("adviento_abiertos_") || k.startsWith("eleccion-"))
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

  if (!abiertos.includes(n)) {
    abiertos.push(n);
    guardarAbiertos(abiertos);
  }
  mostrarRegalo(n);
  abrirModal("regalo");
  reproducirMusica(REGALOS[n - 1]);
  lanzarNieve();
  pintarRejilla();                      // la casilla pasa a verse en mini detrás de la ventana
}

/* ----- Contenido del regalo ----- */
function mostrarRegalo(n) {
  const r = REGALOS[n - 1];
  $("#regalo-dia").textContent = `${n} de diciembre`;
  $("#regalo-titulo").textContent = r.titulo || "";

  const cuerpo = $("#regalo-cuerpo");
  cuerpo.innerHTML = "";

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
