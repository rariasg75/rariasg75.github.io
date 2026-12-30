// Motor de la web. Los textos se cambian en la carpeta "contenido".
const UI = {
  es: { perfil: "Perfil", proyectos: "Proyectos", blog: "Blog", hola: "Hola, soy", contactar: "Escríbeme", camino: "Mi recorrido", pista: "Pulsa una etapa para ver el detalle.", hoy: "Hoy",
        exp: "Experiencia", form: "Formación", cert: "Certificaciones", premios: "Premios", idiomas: "Idiomas", areas: "Especialidades", actual: "actualidad",
        titProy: "Proyectos personales", volver: "Volver al blog", vacio: "Todavía no hay entradas. La primera llegará pronto.", foto: "Foto de ",
        meses: ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"] },
  en: { perfil: "About", proyectos: "Projects", blog: "Blog", hola: "Hi, I'm", contactar: "Email me", camino: "My journey", pista: "Tap a stage to see the details.", hoy: "Today",
        exp: "Experience", form: "Education", cert: "Certifications", premios: "Awards", idiomas: "Languages", areas: "Areas of expertise", actual: "present",
        titProy: "Personal projects", volver: "Back to the blog", vacio: "No posts yet. The first one is coming soon.", foto: "Photo of ",
        meses: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"] }
};
const COLORES = ["#4433e0","#ff5c49","#0f9f7a","#e8a100","#d6338a","#0f8fb5","#6b5b95"];
const guardado = () => { try { return localStorage.getItem("idioma"); } catch { return null; } };
let L = new URLSearchParams(location.search).get("lang") || guardado() || (navigator.language.startsWith("es") ? "es" : "en");
if (!UI[L]) L = "es";

const $ = id => document.getElementById(id);
const tr = v => v && typeof v === "object" && !Array.isArray(v) ? (v[L] || v.es) : v;   // texto en el idioma activo
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const t = v => esc(tr(v));
const mes = f => { const [a, m] = f.split("-"); return UI[L].meses[m - 1] + " " + a; };
const anio = f => { const [a, m] = f.split("-").map(Number); return a + (m - 1) / 12; };
const hoy = new Date().getFullYear() + new Date().getMonth() / 12;
const lista = (a, c = "") => a && a.length ? `<ul class="${c}">${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
const fuera = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "";
const ancla = i => "etapa-" + i;

function trayectoria() {
  const tramos = PERFIL.experiencia.map((e, i) => ({
    i, empresa: tr(e.empresa).replace(/ \(.*/, ""),
    ini: Math.min(...e.puestos.map(p => anio(p.desde))),
    fin: Math.max(...e.puestos.map(p => p.hasta ? anio(p.hasta) : hoy))
  }));
  const ini = Math.min(...tramos.map(x => x.ini)), total = hoy - ini;
  return `<section class="trayectoria"><h2>${UI[L].camino}</h2><p class="suave">${UI[L].pista}</p>
    <div class="barra">${tramos.map(x => `<button type="button" data-ir="${ancla(x.i)}" title="${esc(x.empresa)}"
      aria-label="${esc(x.empresa)}, ${Math.floor(x.ini)} - ${Math.floor(x.fin)}"
      style="left:${(x.ini - ini) / total * 100}%;width:${(x.fin - x.ini) / total * 100}%;--c:${COLORES[x.i % COLORES.length]}">
      ${(x.fin - x.ini) / total > .12 ? `<span>${esc(x.empresa)}</span>` : ""}</button>`).join("")}</div>
    <div class="escala"><span>${Math.floor(ini)}</span><span>${UI[L].hoy}</span></div></section>`;
}

function pintarPerfil() {
  const P = PERFIL, U = UI[L], [titular, ...resto] = tr(P.cargo).split("|").map(s => s.trim());
  $("sec-perfil").innerHTML = `
    <div class="portada">
      <div class="presentacion">
        <p class="hola">${U.hola}</p>
        <h1>${esc(P.nombre)}</h1>
        <p class="cargo">${esc(titular)}</p>
        <p class="lineas">${resto.map(r => `<span>${esc(r)}</span>`).join("")}</p>
        <p class="botones"><a class="boton" href="${esc(P.linkedin)}"${fuera(P.linkedin)}>LinkedIn</a>
          <a class="boton hueco" href="mailto:${esc(P.correo)}">${U.contactar}</a></p>
      </div>
      ${P.foto ? `<div class="marco"><img src="${esc(P.foto)}" alt="${U.foto}${esc(P.nombre)}" width="800" height="1000"></div>` : ""}
    </div>
    <div class="sobre">
      ${P.resumen.map(r => `<p>${t(r)}</p>`).join("")}
    </div>
    <h2 class="oculto">${U.areas}</h2>${lista(tr(P.areas), "fichas")}
    <p class="suave ciudad">${t(P.ubicacion)}</p>
    ${trayectoria()}
    <h2>${U.exp}</h2>
    <div class="etapas">${P.experiencia.map((e, i) => `<div class="etapa" id="${ancla(i)}" tabindex="-1" style="--c:${COLORES[i % COLORES.length]}">
        <h3>${t(e.empresa)}</h3>
        <div>${e.puestos.map(p => `<article><h4>${t(p.puesto)}</h4>
          <p class="suave">${mes(p.desde)} - ${p.hasta ? mes(p.hasta) : U.actual}</p>
          <p>${t(p.texto)}</p>${lista(tr(p.logros))}</article>`).join("")}</div>
      </div>`).join("")}</div>
    <h2>${U.form}</h2>
    <div class="rejilla">${P.formacion.map(f => `<div class="caja"><h4>${t(f.titulo)}</h4><p>${esc(f.centro)}</p><p class="suave">${esc(f.fechas)}</p></div>`).join("")}</div>
    <div class="rejilla tres">
      <div><h3>${U.cert}</h3>${lista(P.certificaciones, "limpia")}</div>
      <div><h3>${U.premios}</h3>${lista(P.premios, "limpia")}</div>
      <div><h3>${U.idiomas}</h3>${lista(tr(P.idiomas), "limpia")}</div>
    </div>`;
}

function pintarProyectos() {
  $("sec-proyectos").innerHTML = `<h1>${UI[L].titProy}</h1><p class="intro">${t(ENTRADA_PROYECTOS)}</p><div class="proyectos">` +
    PROYECTOS.filter(p => p.visible).map(p => `<article class="proyecto" style="--c:${p.color}">
      <div class="cinta"><img src="${esc(p.icono)}" alt=""></div>
      <div class="cuerpo">
        <h2>${esc(p.nombre)}</h2>
        <p class="tipo">${t(p.tipo)}</p>
        <p>${t(p.texto)}</p>${lista(tr(p.puntos))}
        <p class="botones">${p.enlaces.map(l => `<a class="boton" href="${esc(l.url)}"${fuera(l.url)}>${t(l.texto)}</a>`).join("")}</p>
      </div></article>`).join("") + `</div>`;
}

function md(x) {
  const linea = s => esc(s)
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+|mailto:[^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return x.trim().split(/\n\s*\n/).map(b => {
    if (b.startsWith("## ")) { const [h, ...r] = b.split("\n"); return `<h2>${linea(h.slice(3))}</h2>` + (r.length ? md(r.join("\n")) : ""); }
    if (b.startsWith("- ")) return `<ul>${b.split("\n").map(l => `<li>${linea(l.replace(/^- /, ""))}</li>`).join("")}</ul>`;
    return `<p>${linea(b).replace(/\n/g, " ")}</p>`;
  }).join("");
}
const fechaLarga = f => new Date(f + "T12:00:00").toLocaleDateString(L === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

function pintarBlog(id) {
  const pub = ENTRADAS.filter(e => !e.borrador).sort((a, b) => b.fecha.localeCompare(a.fecha));
  const e = pub.find(x => x.id === id);
  $("sec-blog").innerHTML = e
    ? `<article class="entrada"><p><a href="#blog">${UI[L].volver}</a></p><h1>${t(e.titulo)}</h1><p class="suave">${fechaLarga(e.fecha)}</p>${md(tr(e.texto))}</article>`
    : `<h1>Blog</h1>` + (pub.length
      ? pub.map(e => `<article class="caja"><h2><a href="#blog/${esc(e.id)}">${t(e.titulo)}</a></h2><p class="suave">${fechaLarga(e.fecha)}</p><p>${t(e.resumen)}</p></article>`).join("")
      : `<p class="intro">${UI[L].vacio}</p>`);
}

function navegar(subir = true) {
  let [tab, id] = location.hash.slice(1).split("/");
  if (!["perfil", "proyectos", "blog"].includes(tab)) tab = "perfil";
  document.querySelectorAll("main > section").forEach(s => s.hidden = s.id !== "sec-" + tab);
  document.querySelectorAll("nav a").forEach(a => a.dataset.tab === tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  pintarBlog(id);
  if (subir) window.scrollTo(0, 0);
}

function pintar() {
  document.documentElement.lang = L;
  document.querySelectorAll("nav a").forEach(a => a.textContent = UI[L][a.dataset.tab]);
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === L));
  pintarPerfil();
  pintarProyectos();
  $("pie").textContent = `© ${new Date().getFullYear()} ${PERFIL.nombre}`;
}

document.addEventListener("click", ev => {
  const idioma = ev.target.closest("[data-lang]");
  if (idioma) {
    L = idioma.dataset.lang;
    try { localStorage.setItem("idioma", L); } catch {}
    pintar(); navegar(false);
    return;
  }
  const b = ev.target.closest("[data-ir]");
  if (!b) return;
  const d = $(b.dataset.ir);
  d.focus({ preventScroll: true });
  d.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});
window.addEventListener("hashchange", () => navegar());
pintar();
navegar();
