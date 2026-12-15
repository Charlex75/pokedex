# Pokédex

Misión M6 · Boss Final: Next.js — Web Development I.

Pokédex de los 151 Pokémon de Kanto hecha con **Next.js 16 (App Router)**, Tailwind CSS v4 y la [PokéAPI](https://pokeapi.co). Muestra la lista completa, una ficha por Pokémon con sus tipos y estadísticas, y una lista de favoritos que funciona con una API propia.

Reutiliza la PokéAPI que ya usé en la M2 (PokeStat). Para esta última entrega el profesor recomendó hacer algo **simple** en lugar de otro proyecto grande, así que el objetivo ha sido cumplir cada punto de la rúbrica con un código que se entienda y se pueda explicar línea a línea.
## Cómo probarlo

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # tests con Vitest
```

## Qué hace

- **Inicio (`/`)**: rejilla con los 151 Pokémon, su imagen y su número.
- **Ficha (`/pokemon/[slug]`)**: imagen oficial, tipos con su color, altura, peso y estadísticas con barras. Un nombre que no existe (`/pokemon/patata`) muestra una página propia de «no encontrado».
- **Favoritos (`/favoritos`)**: se añaden desde la ficha y se quitan desde la lista.
- **Pantallas de carga y de error** propias, con botón para reintentar.
- Diseño inspirado en la Pokédex (rojo y la «lente» azul), responsive desde móvil, foco visible con teclado y animaciones que respetan «reducir movimiento».

## Rutas y layouts

```
src/app/
├── layout.js                 → layout raíz: cabecera, pie, fuente y título «%s · Pokédex»
├── page.js                   → /            lista de 151 (Server Component, fetch en servidor)
├── loading.js                → pantalla de carga
├── error.js                  → pantalla de error con «Reintentar» ('use client')
├── favoritos/page.js         → /favoritos
├── pokemon/
│   ├── layout.js             → layout anidado: <main> y «← Volver a la lista»
│   └── [slug]/
│       ├── page.js           → /pokemon/pikachu  (ruta dinámica + generateMetadata)
│       └── not-found.js      → «Ese Pokémon no existe»
└── api/favoritos/route.js    → Route Handler: GET, POST y DELETE
src/components/               → Cabecera, BotonFavorito, ListaFavoritos
src/lib/                      → pokeapi.js, formato.js, validar.js, traducciones.js (+ tests)
```

## Frontera servidor / cliente

Todo es **Server Component** salvo tres archivos:

| Archivo | Por qué es `'use client'` |
|---|---|
| `components/BotonFavorito.js` | Tiene `onClick` y estado (`useState`) para el mensaje y el «Guardando…». |
| `components/ListaFavoritos.js` | Los favoritos cambian mientras se usa la app: se piden en el navegador con `useEffect` y se quitan actualizando el estado. |
| `app/error.js` | Next obliga a que los error boundaries sean de cliente (el botón llama a `retry()`). |

La ficha del Pokémon es de servidor (pide los datos) y solo incrusta el botón, que recibe el nombre por props.

## Data fetching y errores

Las llamadas a la PokéAPI están en `src/lib/pokeapi.js` y se hacen **en el servidor**:

- `obtenerListaPokemon()` lanza un error si la respuesta no es correcta → lo recoge `error.js`.
- `obtenerPokemon(nombre)` distingue dos casos:
  - la PokéAPI responde **404** → devuelve `null` y la página llama a `notFound()` → `not-found.js`;
  - cualquier otro fallo → `throw new Error(...)` → `error.js`.

## API propia: `/api/favoritos`

| Método | Cuerpo | Respuestas |
|---|---|---|
| `GET` | — | **200** con la lista |
| `POST` | `{ "nombre": "pikachu" }` | **201** añadido · **400** JSON roto o nombre vacío · **404** no existe en la PokéAPI · **409** ya estaba |
| `DELETE` | `{ "nombre": "pikachu" }` | **200** quitado · **400** JSON roto o nombre vacío · **404** no estaba en favoritos |

Cualquier otro método recibe **405** automáticamente. El nombre se normaliza (`trim().toLowerCase()`) antes de comparar. La consumen `BotonFavorito` (POST) y `ListaFavoritos` (GET y DELETE).

## Tests

Vitest sobre las dos funciones puras de `src/lib/` (`npm test`, 7 tests):

- `validarNombre`: acepta un nombre normal y rechaza texto vacío, solo espacios y algo que no es texto.
- `formatearNumero`: `1 → #001`, `25 → #025` y el caso límite `151 → #151`.

Para comprobar que los tests comprueban de verdad, cambié temporalmente `padStart(3` por `padStart(2`: fallaron los 2 tests que necesitan ceros (`#001` y `#025`) y siguió pasando el de `#151`, que es justo lo esperado.

## Uso de IA

He usado **Claude Code** como agente durante todo el proyecto, con el método de siempre. Le pedí que **dividiera el desarrollo en varias etapas** con el objetivo de hacer un proyecto **simple**. Claude me daba las instrucciones de cada etapa, **yo las programaba** y después Claude revisaba y verificaba el código. El CSS lo dejé en sus manos, como en otras misiones.

**Qué hice yo:** toda la lógica: layouts y navegación, el fetch en servidor, la ruta dinámica con `notFound`, `not-found.js`, `error.js`, `loading.js`, el Route Handler con GET, POST y DELETE, los dos componentes cliente y los tests. Por mi cuenta añadí `datos?.nombre` en la API (sin él, un cuerpo `null` daba 500 en vez de 400), el `try/catch/finally` del botón para el caso sin conexión y el `role="status"` para que los lectores de pantalla lean el mensaje.

**Qué hizo Claude directamente:** la limpieza de la plantilla de `create-next-app`, todo el estilo con Tailwind (tokens en `@theme`, diseño de cada página, colores de los tipos, barras de estadísticas), el archivo de traducciones al español, la función `urlSprite()` para las imágenes de la lista y este README.

**Dónde se equivocó la IA, o me equivoqué yo, y cómo lo detectamos:**
- **`reset()` frente a `retry()` en `error.js`.** Next 16 genera un `AGENTS.md` que pide leer la documentación incluida en el propio proyecto porque la versión ha cambiado. Antes de dar las instrucciones de la etapa 4, Claude la consultó y vio que lo que sabía de versiones anteriores (`reset()`) ya no es lo recomendado: `reset()` vuelve a pintar la página **sin volver a pedir los datos**, así que «Reintentar» no arreglaría un fallo de la API.
- **`unstable_retry`.** En mi `error.js` escribí `unstable_retry`, que fue el nombre experimental en Next 16.2. En la revisión, Claude lo comprobó en la tabla de versiones de la documentación y en el código de Next (`error-boundary.js`): en la 16.5 instalada solo existe `retry`, así que el botón habría fallado al pulsarlo.
- **Dos `<main>` en la ficha.** El layout de `pokemon/` ya pone un `<main>` y mi página añadía otro. Lo detectó la revisión y lo comprobamos contando los `<main>` en el navegador.
- **Lista de favoritos sin manejo de error.** Las instrucciones de Claude para `ListaFavoritos` no incluían qué hacer si la API fallaba, y la página se quedaba en «Cargando…» para siempre. Lo vio Claude en la revisión de la etapa 6 y añadí el `.catch`.
- **Estado antiguo al quitar.** Las instrucciones para quitar usaban `setFavoritos(favoritos.filter(...))`. En la revisión, Claude señaló que, si se pulsan dos «Quitar» muy seguidos, el segundo podría usar la lista antigua; se evitaría con la forma de función `setFavoritos((actuales) => ...)`.
**Verificación:** en cada etapa Claude pasó `npm run lint` y `npm run build` y probó en el navegador:
- las rutas, incluida `/pokemon/Pikachu` en mayúsculas y `/pokemon/patata`;
- todos los códigos de la API con peticiones desde la consola: 201, 200, 400, 404, 409 y 405;
- añadir y quitar favoritos desde la interfaz;
- el diseño a 375 px sin scroll horizontal.

## Autopsia

1. **Un proyecto simple en lugar de otro castillo.** Las misiones anteriores fueron proyectos grandes, y para esta el profesor recomendó algo sencillo. Descarté ampliar la landing de la M5 (Arco de Entrenamiento), porque habría tenido que inventar los datos y el fetch habría sido artificial. Elegí una Pokédex: la PokéAPI ya la conocía y me da un fetch real con un 404 real, que es justo lo que pide el data fetching con `notFound`. El coste es que el proyecto es menos original que los anteriores.

2. **Favoritos guardados en memoria.** La lista vive en un array dentro del Route Handler. Descarté una base de datos, porque habría añadido configuración y código que no pide la rúbrica. El coste es que la lista se vacía al reiniciar el servidor, y que no serviría en un despliegue real con varias instancias, porque cada una tendría su propia memoria.

3. **La lista de favoritos se pide en el cliente.** La lista de 151 se pide en el servidor porque no cambia. Los favoritos sí cambian mientras se usa la app, así que `ListaFavoritos` los pide en el navegador con `useEffect`. Descarté leer el array directamente desde la página de servidor, porque el Route Handler y las páginas no tienen por qué compartir el mismo módulo en memoria, y además la API no se estaría usando desde la app. El coste es un segundo componente cliente y un pequeño «Cargando favoritos…» al entrar.

## Créditos

- Datos e imágenes de la [PokéAPI](https://pokeapi.co).
- Proyecto académico sin ánimo de lucro. Pokémon y sus nombres pertenecen a Nintendo, Game Freak y The Pokémon Company.
