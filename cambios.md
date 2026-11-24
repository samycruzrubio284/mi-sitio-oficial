# Registro de cambios

## 2026-11-18 · Correcciones de la revisión

- Menú: el enlace de la página actual ahora se marca (`aria-current="page"` + subrayado dorado) en escritorio y en el menú móvil (`src/components/Header.astro`).
- Imágenes: todas las `<img>` se reemplazaron por `<Image />` de `astro:assets`, sin `width` ni `height`. Las fotos pasaron de `public/images/` a `src/assets/` (Hero, InvitacionColecciones, CreacionesInsignia, BannerColecciones, Catalogo, BannerAtelier, Historia, CompromisoSostenible y la página de citas).
- Plantilla: se restauró `herramientas/revisar-marca.mjs` (se ejecuta con `node herramientas/revisar-marca.mjs`).
- Limpieza: se eliminaron `Encabezado.astro` y `PiePagina.astro`, restos de la plantilla que no se usaban.

## 2026-11-11 · Ajuste de fotografías y paleta visual

- Se copiaron las fotografías de `pack/imagenes/` a `public/images/` para que Astro pueda servirlas desde las rutas usadas por los componentes.
- Se mantuvieron los nombres originales de los archivos y se añadió `colecciones-banner.jpg`, utilizando la fotografía horizontal de joyería disponible en el pack porque no venía un archivo independiente con ese nombre.
- Se creó también `pack/foto/` con las imágenes para conservar la organización solicitada, sin eliminar `pack/imagenes/`.
- Se ajustaron los tokens a la paleta de siete colores: fondo `#FAF8F5`, superficie `#EFEBE4`, texto `#1B2E24`, acento `#2E4738`, moka `#3E2723`, texto suave `#5D4037` y marca/oro `#C5A059`.
- Se redujo el uso del dorado en botones, bordes y textos secundarios; ahora el verde profundo domina la interfaz y el dorado queda como acento de marca.
- Se conservaron las páginas, contenidos, tipografías, estructura y funcionalidades existentes.


Este archivo registra las tareas completadas durante el desarrollo del sitio, con la entrada más reciente al principio.

## 2026-04-11 · Prompt 14 · El atelier y herencia · Nuestra historia

- Archivos: src/components/atelier/Historia.astro, src/pages/el-atelier-y-herencia.astro
- Qué cambiado: se maquetó la sección narrativa de historia y herencia con texto descriptivo. `npm run verificar` pasó sin errores.

## 2026-04-11 · Prompt 13 · El atelier y herencia · Banner principal

- Archivos: src/components/atelier/BannerAtelier.astro, src/pages/el-atelier-y-herencia.astro
- Qué cambiado: se construyó el banner de cabecera con título "El Atelier & Herencia." y lema "Donde la tradición se convierte en arte." con estética editorial clásica. `npm run verificar` pasó sin errores.

## 2026-04-11 · Prompt 12 · Colecciones · Asesoría personalizada

- Archivos: src/components/colecciones/AsesoriaPersonalizada.astro, src/pages/colecciones.astro
- Qué cambiado: se maquetó la llamada a la acción para solicitud de asesoría personalizada con fondo superficie y borde fino, texto centrado y botón "Solicitar asesoría personalizada" hacia `/citas-privadas-y-boutiques`. `npm run verificar` pasó sin errores.

## 2026-04-11 · Prompt 11 · Colecciones · Paginación

- Archivos: src/components/colecciones/Paginacion.astro, src/pages/colecciones.astro
- Qué cambiado: se añadieron los controles de paginación con botones "Anterior", "1", "2", "3" y "Siguiente", estado activo con color de marca (#C5A059). `npm run verificar` pasó sin errores.

## 2026-04-11 · Prompt 10 · Colecciones · Catálogo de joyas

- Archivos: src/components/colecciones/Catalogo.astro, src/pages/colecciones.astro
- Qué cambiado: se creó la cuadrícula del catálogo con 4 tarjetas de producto, efecto hover, zoom al cursor, acordeón de origen ético y botón "Ver detalles". `npm run verificar` pasó sin errores.

## 2026-04-11 · Prompt 09 · Colecciones · Categorías y filtros

- Archivos: src/components/colecciones/Filtros.astro, src/pages/colecciones.astro
- Qué cambiado: se implementó la barra interactiva de filtros con selector desplegable en móvil y botones horizontales en escritorio, con opciones: Todas las joyas, Solitarios, Gargantillas, Pendientes y Alta joyería. `npm run verificar` pasó sin errores.

## 2026-04-11 · Prompt 08 · Colecciones · Introducción

- Archivos: src/components/colecciones/IntroduccionColecciones.astro, src/pages/colecciones.astro
- Qué cambiado: se maquetó el bloque introductorio "El universo ÉMERAUDE." con texto centrado y bloque contenedor responsivo. `npm run verificar` pasó sin errores.

## 2026-04-11 · Prompt 07 · Colecciones · Banner principal

- Archivos: src/components/colecciones/BannerColecciones.astro, src/pages/colecciones.astro
- Qué cambiado: se construyó el banner de cabecera con título "Nuestras colecciones." y lema "La elegancia tiene infinitas formas." respetando la tipografía Cormorant Garamond. `npm run verificar` pasó sin errores.

## 2026-04-11 · Prompt 06 · Inicio · Invitación a las colecciones

- Archivos: src/components/inicio/InvitacionColecciones.astro, src/pages/index.astro
- Qué cambiado: se implementó el bloque final de llamada a descubrir las colecciones con fondo superficie, borde dorado de 1 px y botón "Descubrir colecciones" hacia `/colecciones`. `npm run verificar` pasó sin errores.

## 2026-04-11 · Prompt 05 · Inicio · Creaciones insignia

- Archivos: src/components/inicio/CreacionesInsignia.astro, src/pages/index.astro
- Qué cambiado: se creó la sección de 4 creaciones insignia con tarjetas, efecto hover `scale(1.04)` y botón "Explorar todas las joyas" hacia `/colecciones`. `npm run verificar` pasó sin errores.

## 2026-04-11 · Prompt 04 · Inicio · Nuestros valores

- Archivos: src/components/inicio/Valores.astro, src/pages/index.astro
- Qué cambiado: se maquetó la sección de los tres valores (extracción ética, taller artesanal y certificación) con tarjetas en cuadrícula responsiva. `npm run verificar` pasó sin errores.

## 2026-04-11 · Prompt 03 · Inicio · Banner principal

- Archivos: src/components/inicio/Hero.astro, src/pages/index.astro
- Qué cambiado: se construyó el hero de bienvenida con texto superior, H1 "ÉMERAUDE & CO.", lema en Imperial Script, párrafo descriptivo y botón "Descubrir nuestras colecciones" hacia `/colecciones`. `npm run verificar` pasó sin errores.

## 2026-04-11 · Prompt 02 · Marco

- Archivos: src/layouts/Layout.astro, src/components/Header.astro, src/components/Footer.astro, src/pages/index.astro, src/pages/colecciones.astro, src/pages/el-atelier-y-herencia.astro, src/pages/citas-privadas-y-boutiques.astro
- Qué cambiado: se implementó el encabezado fijo con navegación y menú desplegable móvil, el pie de página, las 4 páginas base con sus títulos exactos y se eliminaron los componentes de ejemplo Portada y Comprobacion. `npm run verificar` pasó sin errores.

## 2026-04-11 · Prompt 01 · Identidad

- Archivos: src/styles/global.css, public/fonts/Forum-Regular.ttf, public/fonts/CormorantGaramond-Regular.ttf, public/fonts/CormorantGaramond-SemiBold.ttf, public/fonts/ImperialScript-Regular.ttf
- Qué cambiado: se configuraron los tokens de color, tipografías (Forum, Cormorant Garamond, Imperial Script), forma (esquinas rectas, borde 1 px, sombra suave), ancho máximo `max-w-7xl` y estilos base en Tailwind 4/global.css. `npm run verificar` pasó sin errores.

## Ajuste de color global — botones y líneas
- Los botones principales (`.button-primary`) ahora utilizan el verde acento `#2E4738` en lugar del moka.
- El botón secundario conserva borde verde también en hover.
- Los textos secundarios pasan de café a verde acento.
- El footer utiliza explícitamente `bg-acento`.
- Las líneas divisorias de las páginas usan el token global `--color-borde: #2E4738`.

## Corrección de compatibilidad Tailwind CSS 4
- Se eliminaron las directivas `@apply` para los tokens personalizados `bg-fondo`, `font-sans`, `text-texto` y `bg-marca`.
- Los estilos base equivalentes ahora usan propiedades CSS nativas y variables de diseño, evitando el error `Cannot apply unknown utility class`.
