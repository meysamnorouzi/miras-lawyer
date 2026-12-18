/**
 * Builds the social share image (public/og.jpg), the Apple touch icon and a
 * short brand intro film (public/video/miras-intro.mp4) from the generated art.
 *
 *   npm run media        (needs ffmpeg on PATH for the video)
 *
 * Persian text is shaped by sharp/Pango (correct RTL joining) and composited.
 */
import sharp from "sharp";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");
const FONT_DIR = path.join(root, "node_modules/vazirmatn/misc/Farsi-Digits-Non-Latin/fonts/ttf");
const FONT_BOLD = path.join(FONT_DIR, "Vazirmatn-FD-NL-ExtraBold.ttf");
const FONT_REG = path.join(FONT_DIR, "Vazirmatn-FD-NL-Regular.ttf");

/** Render shaped RTL text to a transparent PNG buffer */
async function text(str, { size, color = "#F8F7F2", bold = true, width = 1100, align = "centre" }) {
  const font = bold ? "Vazirmatn ExtraBold" : "Vazirmatn";
  return sharp({
    text: {
      text: `<span foreground="${color}" size="${Math.round(size * 1024 * 0.75)}">${str}</span>`,
      font,
      fontfile: bold ? FONT_BOLD : FONT_REG,
      rgba: true,
      width,
      align,
      dpi: 72,
      wrap: "word",
    },
  })
    .png()
    .toBuffer();
}

const emblemSvg = (size, stroke = "#F8F7F2") => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <g fill="none" stroke="${stroke}" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 58 L12 28 C12 13.1 25.6 7.6 32 4 C38.4 7.6 52 13.1 52 28 L52 58" stroke-width="2.6"/>
    <path d="M8 58 H56" stroke-width="2.6"/>
    <path d="M32 52 V22 M32 40 C27 38 23.5 34.5 22 29 M32 34 C37 32 40.5 28.5 42 23" stroke-width="2.4"/>
  </g>
  <circle cx="32" cy="19" r="3.2" fill="${stroke}"/><circle cx="21.4" cy="26.6" r="2.6" fill="${stroke}"/><circle cx="42.6" cy="20.6" r="2.6" fill="${stroke}"/>
  <path d="M15 49 C25 39 38 34.5 52 35.5 C39 37.5 27.5 42 18.5 51 Z" fill="#3FC1E0"/>
</svg>`;

async function centered(base, layers) {
  const meta = await sharp(base).metadata();
  const comps = [];
  for (const l of layers) {
    const m = await sharp(l.input).metadata();
    comps.push({ input: l.input, top: Math.round(l.top), left: Math.round(l.left ?? (meta.width - m.width) / 2) });
  }
  return sharp(base).composite(comps);
}

async function og() {
  const W = 1200;
  const H = 630;
  const bg = await sharp(path.join(pub, "images/banner.webp")).resize(W, H, { fit: "cover" }).modulate({ brightness: 0.85 }).toBuffer();
  const shade = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="g" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#3FC1E0" stop-opacity=".22"/><stop offset="1" stop-color="#07142A" stop-opacity=".2"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><rect x="40" y="40" width="${W - 80}" height="${H - 80}" rx="28" fill="none" stroke="#5FB3AE" stroke-opacity=".35"/></svg>`,
  );
  const emblem = await sharp(Buffer.from(emblemSvg(130))).png().toBuffer();
  const title = await text("وکیل میراث", { size: 92 });
  const sub = await text("دپارتمان تخصصی ارث، وصیت و تقسیم ترکه", { size: 38, color: "#BDEFFA", bold: false });
  const latin = await sharp({
    text: { text: `<span foreground="#5FB3AE" letter_spacing="12000">MIRAS LAWYER DEPARTMENT</span>`, font: "Times New Roman 22", rgba: true, dpi: 72 },
  })
    .png()
    .toBuffer();
  const img = await centered(bg, [
    { input: shade, top: 0, left: 0 },
    { input: emblem, top: 90 },
    { input: title, top: 235 },
    { input: sub, top: 375 },
    { input: latin, top: 470 },
  ]);
  await img.jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(pub, "og.jpg"));
  console.log("og.jpg");

  // Apple touch icon (180×180)
  const icon = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><rect width="180" height="180" fill="#0F2747"/>${emblemSvg(124).replace("<svg", '<svg x="28" y="24"')}</svg>`,
  );
  await sharp(icon).png().toFile(path.join(root, "src/app/apple-icon.png"));
  console.log("apple-icon.png");
}

/** favicon.ico (16/32/48) and manifest icons (192/512, maskable) */
async function icons() {
  const square = (size, pad) => {
    const inner = Math.round(size * (1 - pad * 2));
    const off = Math.round((size - inner) / 2);
    return Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${pad ? 0 : Math.round(size * 0.22)}" fill="#0F2747"/>${emblemSvg(inner).replace("<svg", `<svg x="${off}" y="${Math.round(off * 0.85)}"`)}</svg>`,
    );
  };
  const dir = path.join(pub, "icons");
  await mkdir(dir, { recursive: true });
  for (const size of [192, 512]) {
    await sharp(square(size, 0.12)).png().toFile(path.join(dir, `icon-${size}.png`));
    await sharp(square(size, 0.2)).png().toFile(path.join(dir, `maskable-${size}.png`));
  }
  // ICO container holding PNG images (supported by every browser since IE Vista)
  const pngs = await Promise.all([16, 32, 48].map((s) => sharp(square(s * 8, 0.06)).resize(s, s).png().toBuffer().then((b) => [s, b])));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(([s, b]) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(s, 0);
    e.writeUInt8(s, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(b.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += b.length;
    return e;
  });
  await writeFile(path.join(root, "src/app/favicon.ico"), Buffer.concat([header, ...entries, ...pngs.map(([, b]) => b)]));
  console.log("favicon.ico, icons/*");
}

async function video() {
  try {
    execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
  } catch {
    console.warn("ffmpeg not found: skipping intro video");
    return;
  }
  const W = 1280;
  const H = 720;
  const tmp = await mkdtemp(path.join(tmpdir(), "miras-film-"));
  const frame = async (name, src, layers, darken = 0.55) => {
    const base = await sharp(path.join(pub, "images", src)).resize(W, H, { fit: "cover", position: "centre" }).toBuffer();
    const shade = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050E1E" stop-opacity="${darken * 0.4}"/><stop offset="1" stop-color="#050E1E" stop-opacity="${darken}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`,
    );
    const img = await centered(base, [{ input: shade, top: 0, left: 0 }, ...layers]);
    const file = path.join(tmp, `${name}.png`);
    await img.png().toFile(file);
    return file;
  };

  const scenes = [
    await frame("s1", "video-poster.webp", [], 0.1),
    await frame("s2", "hero-tree.webp", [
      { input: await text("فراتر از ارث؛", { size: 64 }), top: 470 },
      { input: await text("آینده‌ای روشن‌تر برای خانواده شما", { size: 44, color: "#BDEFFA" }), top: 565 },
    ]),
    await frame("s3", "family.webp", [
      { input: await text("از گواهی حصر وراثت تا تقسیم ترکه", { size: 54 }), top: 520 },
      { input: await text("همه مراحل، زیر یک سقف", { size: 38, color: "#BDEFFA", bold: false }), top: 610 },
    ]),
    await frame("s4", "department.webp", [
      { input: await text("تیمی متخصص، فقط در حوزه ارث", { size: 56 }), top: 540 },
    ]),
    await frame("s5", "banner.webp", [
      { input: await sharp(Buffer.from(emblemSvg(150))).png().toBuffer(), top: 150 },
      { input: await text("وکیل میراث", { size: 84 }), top: 320 },
      { input: await text("میراث شما، امانت ماست", { size: 42, color: "#BDEFFA", bold: false }), top: 450 },
    ], 0.35),
  ];

  const D = 3.2; // seconds per scene
  const X = 0.8; // crossfade
  const fps = 25;
  const inputs = scenes.flatMap((s) => ["-i", s]);
  // gentle Ken Burns zoom on every scene, then chained crossfades
  const zoom = scenes
    .map(
      (_, i) =>
        `[${i}:v]scale=${W * 2}:${H * 2},zoompan=z='min(zoom+0.0009,1.08)':d=${Math.ceil((D + X) * fps)}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=${W}x${H}:fps=${fps},format=yuv420p,setsar=1[v${i}]`,
    )
    .join(";");
  let chain = "";
  let last = "v0";
  for (let i = 1; i < scenes.length; i++) {
    const out = `x${i}`;
    chain += `;[${last}][v${i}]xfade=transition=${i % 2 ? "fade" : "smoothleft"}:duration=${X}:offset=${(D * i).toFixed(2)}[${out}]`;
    last = out;
  }
  const total = D * scenes.length + X;
  chain += `;[${last}]fade=t=in:st=0:d=0.8,fade=t=out:st=${(total - 1).toFixed(2)}:d=1[out]`;

  await mkdir(path.join(pub, "video"), { recursive: true });
  const outFile = path.join(pub, "video/miras-intro.mp4");
  execFileSync(
    "ffmpeg",
    [
      "-y",
      ...inputs,
      "-filter_complex",
      zoom + chain,
      "-map",
      "[out]",
      "-c:v",
      "libx264",
      "-preset",
      "slow",
      "-crf",
      "27",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "-an",
      outFile,
    ],
    { stdio: ["ignore", "ignore", "pipe"] },
  );
  await rm(tmp, { recursive: true, force: true });
  console.log("video/miras-intro.mp4");
}

/**
 * Per-page share cards (1200×630): the section's own illustration on the
 * left, the shaped Persian title on the right. Used by src/lib/seo.ts.
 */
const cards = [
  ["inheritance", "svc-inheritance", "وکیل ارث و میراث", "تعیین دقیق سهم‌الارث همسر، فرزندان و همه وراث"],
  ["certificate", "svc-certificate", "گواهی حصر وراثت", "دریافت سریع و بی‌نقص انحصار وراثت، حضوری و الکترونیکی"],
  ["classes", "svc-classes", "طبقات تقسیم ارث", "وراث نسبی و سببی، فرض‌بر و قرابت‌بر"],
  ["dispute", "svc-dispute", "دعاوی بین وراث", "تقسیم ترکه، جعل وصیت‌نامه، خلع ید و مطالبه سهم‌الارث"],
  ["tax", "svc-tax", "مالیات بر ارث", "اظهارنامه و محاسبه مالیات، در مهلت قانونی"],
  ["property", "svc-property", "ملک ورثه‌ای", "خرید، فروش، افراز و مشارکت در ساخت ملک ورثه‌ای"],
  ["will", "svc-will", "وصیت‌نامه", "تنظیم و تنفیذ وصیت تملیکی، عهدی، رسمی و خودنوشت"],
  ["guardian", "svc-guardian", "اموال محجور پس از فوت", "حکم قیمومت و حفظ سهم‌الارث صغیر و محجور"],
  ["presumed", "svc-presumed", "حکم فوت فرضی", "موت فرضی غایب مفقودالاثر و سهم‌الارث او"],
  ["seizure", "svc-seizure", "دعاوی مرتبط با وراث", "توقیف و رفع توقیف سهم‌الارث، فرار از دین و تبانی"],
  ["dowry", "svc-dowry", "مهریه از ترکه شوهر", "وصول مهریه زن به‌عنوان دین، پیش از تقسیم ارث"],
  ["forgery", "svc-forgery", "جعل اسناد و وصیت‌نامه", "کارشناسی خط و امضا و ابطال اسناد مجعول متوفی"],
  ["services", "svc-inheritance", "خدمات تخصصی وکیل میراث", "۱۱ حوزه تخصصی ارث، وصیت و تقسیم ترکه"],
  ["blog", "documents", "بلاگ حقوقی ارث و وراثت", "راهنماهای کاربردی، به زبان ساده و دقیق"],
  ["team", "department", "تیم وکلای میراث", "وکلای پایه یک و کارشناسان متخصص ارث"],
  ["about", "about", "درباره وکیل میراث", "دپارتمانی متمرکز بر ارث، وصیت و ترکه"],
  ["contact", "contact", "تماس با وکیل میراث", "مشاوره حضوری، تلفنی و آنلاین"],
];

async function ogCards() {
  const W = 1200;
  const H = 630;
  const dir = path.join(pub, "og");
  await mkdir(dir, { recursive: true });
  const shade = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0.36" stop-color="#07142A" stop-opacity="0"/><stop offset="0.6" stop-color="#07142A" stop-opacity="0.96"/><stop offset="1" stop-color="#050E1E"/></linearGradient></defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
      <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="26" fill="none" stroke="#5FB3AE" stroke-opacity=".35"/>
      </svg>`,
  );
  const brand = await text("وکیل میراث · دپارتمان تخصصی ارث", { size: 26, color: "#5FB3AE", bold: false, width: 540, align: "right" });
  const logo = await sharp(Buffer.from(emblemSvg(76))).png().toBuffer();
  const bar = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="4"><rect width="80" height="4" rx="2" fill="#3FC1E0"/></svg>`)).png().toBuffer();
  for (const [name, src, title, sub] of cards) {
    // illustration shifted into the left half, title area on the right
    const art = await sharp(path.join(pub, "images", `${src}.webp`))
      .resize({ height: H, width: Math.round(H * 1.78), fit: "cover" })
      .extract({ left: 250, top: 0, width: 820, height: H })
      .toBuffer();
    const bg = await sharp({ create: { width: W, height: H, channels: 3, background: "#07142A" } })
      .composite([{ input: art, left: 0, top: 0 }])
      .png()
      .toBuffer();
    const t = await text(title, { size: 62, width: 540, align: "right" });
    const st = await text(sub, { size: 30, color: "#BDEFFA", bold: false, width: 540, align: "right" });
    const tm = await sharp(t).metadata();
    const sm = await sharp(st).metadata();
    const right = (m) => W - 70 - m.width;
    await sharp(bg)
      .composite([
        { input: shade, top: 0, left: 0 },
        { input: logo, top: 70, left: W - 70 - 76 },
        { input: t, top: 190, left: right(tm) },
        { input: st, top: 210 + tm.height, left: right(sm) },
        { input: bar, top: 250 + tm.height + sm.height, left: W - 70 - 80 },
        { input: brand, top: 470, left: right(await sharp(brand).metadata()) },
      ])
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(path.join(dir, `${name}.jpg`));
    console.log(`og/${name}.jpg`);
  }
}

// `npm run media -- og` only rebuilds the share cards
const onlyOg = process.argv.includes("og");
if (!onlyOg) await og();
await ogCards();
await icons();
if (!onlyOg) {
  await video();
  await writeFile(path.join(pub, "video/.keep"), "");
}
