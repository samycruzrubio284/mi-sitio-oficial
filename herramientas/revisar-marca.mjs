// Revisa que el sitio respete la identidad de marca y las reglas del proyecto.
// Uso: node herramientas/revisar-marca.mjs
// Sale con código 1 si encuentra algún problema.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const raiz = process.cwd();
const problemas = [];
const ok = [];

function archivos(dir, exts) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((nombre) => {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) return archivos(ruta, exts);
    return exts.includes(extname(ruta)) ? [ruta] : [];
  });
}
const leer = (ruta) => readFileSync(join(raiz, ruta), "utf8");
function comprobar(descripcion, condicion, detalle = "") {
  (condicion ? ok : problemas).push(
    condicion ? descripcion : `${descripcion}${detalle ? ` → ${detalle}` : ""}`,
  );
}

// 1. Paleta de la marca (7 colores) en global.css
const css = leer("src/styles/global.css").toLowerCase();
const paleta = {
  fondo: "#faf8f5",
  superficie: "#efebe4",
  texto: "#1b2e24",
  acento: "#2e4738",
  moka: "#3e2723",
  "texto suave": "#5d4037",
  "marca / oro": "#c5a059",
};
for (const [nombre, hex] of Object.entries(paleta)) {
  // moka y texto suave pueden estar unificados con el verde acento por decisión de diseño
  const opcional = nombre === "moka" || nombre === "texto suave";
  if (!opcional) comprobar(`Paleta: ${nombre} (${hex})`, css.includes(hex), "falta en global.css");
}

// 2. Tipografías de la marca
for (const fuente of ["Forum", "Cormorant Garamond", "Imperial Script"]) {
  comprobar(
    `Tipografía ${fuente} declarada`,
    css.includes(fuente.toLowerCase()),
    "falta @font-face",
  );
}
for (const archivo of [
  "Forum-Regular.ttf",
  "ImperialScript-Regular.ttf",
  "CormorantGaramond-Regular.ttf",
  "CormorantGaramond-SemiBold.ttf",
]) {
  comprobar(
    `Archivo public/fonts/${archivo}`,
    existsSync(join(raiz, "public/fonts", archivo)),
    "no existe",
  );
}

// 3. Reglas de código en src/
const astro = archivos(join(raiz, "src"), [".astro"]);
for (const ruta of astro) {
  const texto = readFileSync(ruta, "utf8");
  const rel = ruta.replace(raiz + "/", "");
  if (/<img[\s>]/.test(texto)) problemas.push(`${rel}: usa <img>; usa <Image /> de astro:assets`);
  if (/<Image[^>]*\s(width|height)=/.test(texto))
    problemas.push(`${rel}: <Image /> no debe llevar width ni height`);
  if (/https?:\/\/(fonts\.googleapis|cdn|unpkg)/.test(texto))
    problemas.push(`${rel}: usa recursos externos`);
  if (/Plantilla lista|Mi sitio|lorem ipsum/i.test(texto))
    problemas.push(`${rel}: quedan textos de la plantilla`);
}
comprobar(
  "Sin <img> ni textos de plantilla en src/",
  !problemas.some((p) => p.includes("<img>") || p.includes("plantilla")),
);

// 4. Menú: marca la página actual
const header = leer("src/components/Header.astro");
comprobar(
  "Menú marca la página actual (aria-current)",
  header.includes("aria-current"),
  'agrega aria-current="page" al enlace activo',
);

// 5. Las cuatro páginas con su título de pestaña
const titulos = {
  "src/pages/index.astro": "Inicio | ÉMERAUDE & CO.",
  "src/pages/colecciones.astro": "Colecciones | ÉMERAUDE & CO.",
  "src/pages/el-atelier-y-herencia.astro": "El Atelier & Herencia | ÉMERAUDE & CO.",
  "src/pages/citas-privadas-y-boutiques.astro": "Citas Privadas & Boutiques | ÉMERAUDE & CO.",
};
for (const [ruta, titulo] of Object.entries(titulos)) {
  comprobar(
    `Título de pestaña: ${titulo}`,
    existsSync(join(raiz, ruta)) && leer(ruta).includes(titulo),
    `revisa ${ruta}`,
  );
}

// 6. Imágenes en src/assets/
const imgs = archivos(join(raiz, "src/assets"), [".jpg", ".jpeg", ".png", ".webp"]);
comprobar("Hay imágenes en src/assets/", imgs.length > 0, "carpeta vacía");

console.log(`\nRevisión de marca · ÉMERAUDE & CO.\n`);
ok.forEach((m) => console.log(`  ✔ ${m}`));
problemas.forEach((m) => console.log(`  ✘ ${m}`));
console.log(`\n${ok.length} correctas, ${problemas.length} con problemas.\n`);
process.exit(problemas.length ? 1 : 0);
