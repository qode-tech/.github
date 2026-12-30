// Draws the animated images of the README into profile/. GitHub shows them as plain images, so
// everything lives inside each SVG: text as outlines (no web fonts) and motion as CSS.
// Usage: cd scripts && npm install && npm run build
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import opentype from "opentype.js";

const here = (path) => new URL(path, import.meta.url);
const font = (style, folder = "archivo", family = "Archivo") => {
    const file = readFileSync(here(`node_modules/@expo-google-fonts/${folder}/${style}/${family}_${style}.ttf`));
    return opentype.parse(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength));
};
const REGULAR = font("400Regular");
const MEDIUM = font("500Medium");
const MONO = font("500Medium", "jetbrains-mono", "JetBrainsMono");

const CREAM = "#ece7dc";
const INK = "#1d1d1c";

const n = (value) => +value.toFixed(1);
const outline = (face, text, x, y, size) => face.getPath(text, x, y, size).toPathData(1);
const widthOf = (face, text, size) => face.getAdvanceWidth(text, size);
const save = (name, svg) => writeFileSync(here(`../profile/${name}.svg`), svg.replace(/\n\s*/g, "\n").trim() + "\n");

// The same particles on every build, so that a rebuild changes nothing by itself.
function random(seed) {
    return () => {
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
const STILL = "@media (prefers-reduced-motion:reduce){*{animation:none!important}}";

// null, the pet of qode: the sprite of qode.cli (src/shared/pet.ts). # is body or eyes.
const SPRITE = [
    "......####............####..",
    "......####............####..",
    "......######..........####..",
    "......######..........####..",
    "....########################",
    "....########################",
    "....#######..............###",
    "....#######..............###",
    "....######................##",
    "....######................##",
    "....######..##........##..##",
    "....######...##.......##..##",
    "....######....##......##..##",
    "....######...##.......##..##",
    "....######..##............##",
    "##..######................##",
    "##..######................##",
    "###########..............###",
    "###########..............###",
    "..##########################",
    "..##########################",
    "....######################..",
    "....######################..",
    "..........####......####....",
    "..........####......####....",
];
const COLUMNS = 28;
const ROWS = 25;
const isEye = (x, y) => y >= 10 && y <= 14 && x >= 12 && x <= 23;

// Dots of one size as a single path: thousands of circles would be too heavy to move.
const dots = (points, r) =>
    `<path stroke-width="${n(r * 2)}" d="${points.map(([x, y]) => `M${n(x)} ${n(y)}h.1`).join("")}"/>`;

// Deals the points among groups that float on their own. Each group goes around its place without
// leaving it, so the shape holds. `reach` is how far, and `sizes` the radius of the smallest and
// the biggest dots.
function floating(points, { count, reach, sizes, light, next }) {
    const groups = Array.from({ length: count }, () => []);
    points.forEach((point) => groups[Math.floor(next() * count)].push(point));
    return groups
        .map((group, i) => {
            if (!group.length) return "";
            const angle = next() * Math.PI * 2;
            const far = reach * (0.45 + next() * 0.55);
            const [x, y] = [Math.cos(angle) * far, Math.sin(angle) * far];
            // Like stars: most of them tiny and a few a lot bigger.
            const r = sizes[0] + (sizes[1] - sizes[0]) * (i / Math.max(1, count - 1)) ** 1.6;
            const time = 5 + next() * 5;
            const style =
                `--x:${n(x)}px;--y:${n(y)}px;opacity:${(light[0] + next() * (light[1] - light[0])).toFixed(2)};` +
                `animation-duration:${n(time)}s;animation-delay:-${n(next() * time)}s`;
            return `<g class="o" style="${style}">${dots(group, r)}</g>`;
        })
        .join("\n");
}

// null made of particles, with its top left corner at `left` and `top`.
function pet({ left, top, cell, perCell, next }) {
    const body = [];
    // By row: to blink, each one goes to the middle row, so that a shut eye is still of particles.
    const eyes = new Map();
    const echo = [];
    SPRITE.forEach((row, y) => {
        [...row].forEach((pixel, x) => {
            if (pixel !== "#") return;
            const spot = () => [left + (x + next()) * cell, top + (y + next()) * cell];
            if (isEye(x, y) && !eyes.has(y)) eyes.set(y, []);
            const list = isEye(x, y) ? eyes.get(y) : body;
            // The eyes are small, so they need more particles to be read.
            const amount = isEye(x, y) ? perCell * 1.3 : perCell;
            for (let i = 0; i < amount; i++) list.push(spot());
            const [ex, ey] = spot();
            echo.push([ex + cell * (0.5 + next() * 1.1), ey + cell * (0.2 + next() * 0.4)]);
        });
    });
    const sizes = [cell * 0.05, cell * 0.2];
    const reach = cell * 0.42;
    return `
  ${floating(echo, { count: 6, reach: reach * 1.6, sizes: [cell * 0.07, cell * 0.14], light: [0.16, 0.3], next })}
  ${floating(body, { count: 40, reach, sizes, light: [0.68, 1], next })}
  ${[...eyes].map(([y, points]) => `<g class="e" style="--d:${n((12 - y) * cell)}px">${floating(points, { count: 6, reach: cell * 0.2, sizes, light: [0.75, 1], next })}</g>`).join("\n")}`;
}

// `o` goes around its place. `e` blinks: once, and later twice in a row.
const PET_STYLE = `
    path{stroke-linecap:round}
    .o{animation:o 8s linear infinite}
    .e{animation:e 7s infinite}
    @keyframes o{0%,100%{transform:translate(var(--x),var(--y))}25%{transform:translate(calc(var(--y)*-.6),calc(var(--x)*.6))}50%{transform:translate(calc(var(--x)*-1),calc(var(--y)*-1))}75%{transform:translate(calc(var(--y)*.6),calc(var(--x)*-.6))}}
    @keyframes e{0%,38%,43%,84%,88%,92%,96%,100%{transform:none}40%,41%,86%,94%{transform:translateY(var(--d))}}`;

// The name, one # per square.
const NAME = [
    "...............................###............",
    "...............................###............",
    "...............................###............",
    ".#########...########....#########...########.",
    "##########..##########..##########..##########",
    "###....###..###....###..###....###..###....###",
    "###....###..###....###..###....###..##########",
    "###....###..###....###..###....###..##########",
    "###....###..###....###..###....###..###.......",
    "##########..##########..##########..##########",
    ".#########...########....#########...#########",
    ".......###....................................",
    ".......###....................................",
    ".......###....................................",
];

function banner() {
    const W = 1760;
    const H = 580;
    const next = random(12);
    const name = NAME.flatMap((row, y) =>
        [...row.matchAll(/#+/g)].map((run) => `M${130 + run.index * 20} ${96 + y * 20}h${run[0].length * 20}v20h-${run[0].length * 20}z`),
    ).join("");

    // Loose dust around null. It does not reach the first letters of the name.
    const dust = Array.from({ length: 170 }, () => [860 + next() * 920, next() * H]);

    // What null leaves behind: it comes out of its side, moves away and fades.
    const trail = Array.from({ length: 14 }, (_, i) => {
        const points = Array.from({ length: 46 }, () => [1555 + next() ** 1.5 * 190, 300 + (next() + next() - 1) * 140]);
        const style = `opacity:${(0.35 + next() * 0.35).toFixed(2)};animation-delay:-${n((i * 9) / 14)}s`;
        return `<g class="t" style="${style}">${dots(points, 0.8 + (i % 5) * 0.28)}</g>`;
    });

    const phrase = "Creamos software que impulsa ideas, equipos y negocios.";
    const size = (36 * 918) / widthOf(REGULAR, phrase, 36);

    save("banner", `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t">
  <title id="t">qode: ${phrase}</title>
  <style>${PET_STYLE}
    .t{animation:t 9s linear infinite}
    .n{animation:n 1.1s cubic-bezier(.16,1,.3,1) backwards}
    .s{animation-delay:.18s}
    @keyframes t{0%{opacity:0;transform:translate(-24px)}25%,65%{opacity:.6}100%{opacity:0;transform:translate(60px)}}
    @keyframes n{from{opacity:0;transform:translateY(18px)}}
    ${STILL}
  </style>
  <defs><radialGradient id="g" gradientUnits="userSpaceOnUse" cx="1370" cy="280" r="800"><stop stop-color="#2a2a29"/><stop offset="1" stop-color="#050505"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <g stroke="#f6f3ec" fill="none">
  ${floating(dust, { count: 12, reach: 26, sizes: [0.8, 2], light: [0.2, 0.5], next })}
  ${trail.join("\n")}
  ${pet({ left: 1083, top: 77, cell: 17.3, perCell: 11, next })}
  </g>
  <path class="n" fill="${CREAM}" shape-rendering="crispEdges" d="${name}"/>
  <path class="n s" fill="#b5b3ad" d="${outline(REGULAR, phrase, 130, 464, size)}"/>
</svg>`);
}

// null as qode.cli draws it: solid, standing on a line, with a balloon at its side as in the
// terminal. It has no background, so it needs one color for each theme of GitHub. `side` is where
// null is, and `order` keeps the four of them from blinking at once.
function balloonPet(name, side, lines, order) {
    const W = 410;
    const H = 182;
    const CELL = 6;
    const GROUND = 178;
    const SIZE = 26;
    const LEADING = 31;
    const GAP = 28;
    const isLeft = side === "left";
    const left = isLeft ? 0 : W - COLUMNS * CELL;
    const top = GROUND - ROWS * CELL;

    let body = "";
    let eyes = "";
    SPRITE.forEach((row, y) => {
        for (const run of row.matchAll(/#+/g)) {
            // A row of the face holds the body and the eyes in separate runs.
            const long = run[0].length * CELL;
            const path = `M${left + run.index * CELL} ${top + y * CELL}h${long}v${CELL}h-${long}z`;
            if (isEye(run.index, y)) eyes += path;
            else body += path;
        }
    });

    // The eyes when it blinks: a line each.
    const shut = [[12, 5], [21, 3]]
        .map(([column, long]) => `M${left + column * CELL} ${top + 12 * CELL}h${long * CELL}v${CELL}h-${long * CELL}z`)
        .join("");

    const letter = widthOf(MONO, "a", SIZE);
    const width = Math.ceil(Math.max(...lines.map((line) => line.length)) * letter) + 28;
    const height = lines.length * LEADING + 20;
    const x = isLeft ? COLUMNS * CELL + GAP : left - GAP - width;
    // At the height of the eyes, where the arrow points.
    const eyeLine = top + 12.5 * CELL;
    const y = Math.max(10, Math.round(eyeLine - height / 2) - 6);
    // Thick above and below and thin at the sides, like the balloon of the terminal.
    const box = `M${x} ${y}h${width}v3h-${width}zM${x} ${y + height - 3}h${width}v3h-${width}zM${x} ${y}h1.5v${height}h-1.5zM${x + width - 1.5} ${y}h1.5v${height}h-1.5z`;
    const arrow = isLeft
        ? `M${x - 7} ${eyeLine - 7}v14l-12-7z`
        : `M${x + width + 7} ${eyeLine - 7}v14l12-7z`;
    // It is written letter by letter.
    let written = 0;
    const text = lines.flatMap((line, row) =>
        [...line].map((char, i) => {
            const delay = (0.6 + written++ * 0.045).toFixed(2);
            if (char === " ") return "";
            const baseline = y + 10 + row * LEADING + LEADING / 2 + SIZE * 0.36;
            return `<path class="c" style="animation-delay:${delay}s" d="${outline(MONO, char, x + 14 + i * letter, baseline, SIZE)}"/>`;
        }),
    ).join("");

    for (const [theme, color] of [["dark", CREAM], ["light", INK]]) {
        save(`assets/${name}-${theme}`, `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t">
  <title id="t">null: ${lines.join(" ")}</title>
  <style>
    .c{animation:c .01s backwards}
    .e,.z{animation:e 5s -${n(order * 1.3)}s step-end infinite}
    .z{opacity:0;animation-name:z}
    .j{animation:j 9s ${n(3 + order * 0.8)}s step-end infinite}
    .a{animation:a 1.6s step-end infinite}
    @keyframes c{from{opacity:0}}
    @keyframes e{0%,50%,93%,97%{opacity:1}47%,90%,94.5%{opacity:0}}
    @keyframes z{0%,50%,93%,97%{opacity:0}47%,90%,94.5%{opacity:1}}
    /* A short hop, one pixel of null at a time. */
    @keyframes j{0%{transform:translateY(-${CELL}px)}1.2%{transform:translateY(-${2 * CELL}px)}3%{transform:translateY(-${CELL}px)}4.2%,100%{transform:none}}
    @keyframes a{0%{transform:none}50%{transform:translateX(${isLeft ? -3 : 3}px)}}
    ${STILL}
  </style>
  <g fill="${color}">
    <g class="j" shape-rendering="crispEdges"><path d="${body}"/><path class="e" d="${eyes}"/><path class="z" d="${shut}"/></g>
    <path shape-rendering="crispEdges" d="M0 ${GROUND}h${W}v3H0z"/>
    <path d="${box}"/>
    <path class="a" d="${arrow}"/>
    ${text}
  </g>
</svg>`);
    }
}

const simpleIcon = (name) => {
    const svg = readFileSync(here(`node_modules/simple-icons/icons/${name}.svg`), "utf8");
    return `<path fill="${CREAM}" d="${svg.match(/ d="([^"]+)"/)[1]}"/>`;
};
const drawn = (d) => `<path fill="none" stroke="${CREAM}" stroke-width="2" d="${d}"/>`;
const MAIL = drawn("M2 4h20v16H2zM2 5l10 8L22 5");
const ARROW = drawn("M6 18L18 6M8 6h10v10");
const PROMPT = drawn("M4 5l7 7l-7 7M12 19h9");

// `order` is its place in its row: the light goes through the row and then rests.
function button(name, label, icon, order) {
    const H = 40;
    const text = 42;
    const W = Math.ceil(text + widthOf(MEDIUM, label, 16) + 16);
    // The same stepped corners as the balloons of null.
    const box = (i) =>
        `M${4 + i} ${i}H${W - 4 - i}V${2 + i}H${W - 2 - i}V${4 + i}H${W - i}V${H - 4 - i}H${W - 2 - i}V${H - 2 - i}H${W - 4 - i}V${H - i}` +
        `H${4 + i}V${H - 2 - i}H${2 + i}V${H - 4 - i}H${i}V${4 + i}H${2 + i}V${2 + i}H${4 + i}z`;
    save(`assets/button-${name}`, `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t">
  <title id="t">${label}</title>
  <style>
    .l{animation:l 7s ${n(1.5 + order * 0.22)}s ease-in-out infinite backwards}
    @keyframes l{0%{transform:translateX(-70px)}18%,100%{transform:translateX(${W + 10}px)}}
    ${STILL}
  </style>
  <defs>
    <linearGradient id="g"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="c"><path d="${box(0)}"/></clipPath>
  </defs>
  <path fill="#4a4a47" d="${box(0)}"/>
  <path fill="${INK}" d="${box(1)}"/>
  <g clip-path="url(#c)"><path class="l" transform="translate(-70)" fill="url(#g)" d="M16 0h44L44 40H0z"/></g>
  <g transform="translate(15 11.5) scale(.7083)">${icon}</g>
  <path fill="${CREAM}" d="${outline(MEDIUM, label, text, 25.6, 16)}"/>
</svg>`);
}

mkdirSync(here("../profile/assets/"), { recursive: true });
banner();
[
    ["null-hello", "left", ["Hola, soy", "Null.", "¡Bienvenido", "a qode!"]],
    ["null-services", "right", ["¿Qué", "hacemos?"]],
    ["null-projects", "left", ["Estos son", "nuestros", "proyectos"]],
    ["null-idea", "right", ["¿Tienes", "una idea?"]],
].forEach(([name, side, lines], order) => balloonPet(name, side, lines, order));
button("qode-cli", "qode.cli", PROMPT, 0);
button("monitorq", "MonitorQ", ARROW, 1);
button("email", "Escríbenos", MAIL, 0);
button("youtube", "YouTube", simpleIcon("youtube"), 1);
button("instagram", "Instagram", simpleIcon("instagram"), 2);
