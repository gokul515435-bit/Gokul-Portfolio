import type { Category, PortfolioMedia, Project, LayoutHint } from './types';

/*
 * ─── YOUR WORK ────────────────────────────────────────────────────────────────
 * Generated from your Google Drive folders by scripts/import-media.mjs, then
 * edit freely: reorder lines, rename titles, add subtitles/credits.
 * Files live in /public/media/<slug>/ (full.mp4, preview.mp4, poster.jpg).
 * width/height are the real pixel size of full.mp4 — they drive the layout.
 *
 * To add credits to one project, pass a last argument, e.g.
 *   project(1, 'oreo', 'Oreo', 'Brand film', ['Brand'], 1920, 1080, true,
 *     { year: 2025, client: 'Oreo', role: 'Animation', tools: ['After Effects'] }),
 * ────────────────────────────────────────────────────────────────────────────
 */

const M = (slug: string, file: string) => `/media/${slug}/${file}`;
/** Full-length films: served from Vercel Blob in production (VITE_FILM_BASE), from /media locally. */
const FILM_BASE = (import.meta.env.VITE_FILM_BASE as string | undefined)?.replace(/\/$/, '') || '/media';
const FILM = (slug: string) => `${FILM_BASE}/${slug}/full.mp4`;

/** Silent behind-the-scenes loop: /public/media/<slug>/bts-<n>.mp4 + bts-<n>.jpg */
function bts(slug: string, n: number, caption: string, alt: string, width = 1920, height = 1080): PortfolioMedia {
  const src = M(slug, `bts-${n}.mp4`);
  return { id: `${slug}-bts-${n}`, type: 'video', src, preview: src, poster: M(slug, `bts-${n}.jpg`), width, height, caption, alt };
}

/** One scene of a film as a silent loop: /public/media/<slug>/shot-<n>.mp4 + shot-<n>.jpg */
function shot(slug: string, n: number, caption: string, alt: string, width = 1080, height = 1920): PortfolioMedia {
  const src = M(slug, `shot-${n}.mp4`);
  return { id: `${slug}-shot-${n}`, type: 'video', src, preview: src, poster: M(slug, `shot-${n}.jpg`), width, height, caption, alt };
}

function project(
  order: number,
  slug: string,
  title: string,
  subtitle: string,
  category: Category[],
  width: number,
  height: number,
  _hasAudio: boolean,
  extra: Partial<Project> = {},
  layoutHint?: LayoutHint, // 'hero' = full width of the grid
): Project {
  const cover: PortfolioMedia = {
    id: `${slug}-video`,
    type: 'video',
    src: FILM(slug),
    preview: M(slug, 'preview.mp4'),
    poster: M(slug, 'poster.jpg'),
    width,
    height,
    layoutHint,
    alt: `${title}: ${subtitle}. Motion design by Gokul Muthyala`,
  };
  return { slug, title, subtitle, category, cover, media: [cover], order, ...extra };
}

// The first argument of project(...) sets the order on the Work page (1 = first). Lines below are grouped by category, not by order.
export const projects: Project[] = [
  // ── Brand ──
  project(14, '2020-tax', '2020 Tax', 'AI tax refunds, made simple', ['Brand'], 1080, 1920, true, {
    description: 'A vertical launch film for an AI-powered tax refund app built for PAYE workers in Ireland. Bright gradient UI scenes walk through scanning documents, analysing data and claiming a refund, paced for social feeds.',
    deliverables: ['Vertical social film (9:16)', '1:15'],
  }),
  project(6, 'kissht-todo', 'Kissht ToDo', 'Money rules, in collage', ['Brand'], 1920, 1080, true, {
    description: 'A brand film for Kissht that turns personal-finance rules — emergency funds, credit scores, getting out of debt — into a playful paper-collage world of cut-outs, gauges and notebook textures.',
    deliverables: ['Brand film (16:9)', '2:47'],
  }),
  project(4, 'lost-poem', 'Lost Poem', 'An illustrated poem among the stars', ['Brand'], 1280, 720, true, {
    description: 'A Hindi poem brought to life through hand-drawn illustration: a moon, planets and flowing cosmic hair drift across a deep-blue night as the lyrics unfold on screen.',
    deliverables: ['Illustrated film (16:9)', '2:01'],
  }),
  project(3, 'oreo', 'Oreo', 'A cricket legacy, in a limited-edition pack', ['Brand'], 1270, 720, true, {
    description: 'A campaign film for a cricket-themed limited-edition Oreo pack — bold LEGACIES typography, stadium energy and a punchy product reveal that ends on the collect-now call to action.',
    deliverables: ['Campaign film (16:9)', '1:04'],
  }),
  // ── Explainer ──
  project(1, 'coffee-cup', 'Coffee Cup', 'Can a coffee cup save the ocean?', ['Explainer'], 1920, 1080, true, {
    featured: true,
    description: 'Episode one of Small Fixes, a short data explainer on coffee-cup waste. Black-and-white cut-outs, bold type and charts built from stacked cups lead from the billions thrown away each year to a simple deposit, return, wash and reuse loop.',
    deliverables: ['Data explainer (16:9)', '0:37'],
    behindTheScenes: [
      bts('coffee-cup', 1, 'Opening title', 'Working view of the opening title, with layer handles and guides around the cups and text'),
      bts('coffee-cup', 2, 'Cups around the Earth', 'Working view of the globe scene, with 3D axes on every cup in the ring'),
      bts('coffee-cup', 3, 'Coffee has to come back', 'Working view of cups dropping into a box, with their layer outlines visible inside it'),
    ],
  }, 'hero'),
  project(2, 'singing', 'Singing', 'What does your city sound like without birds?', ['Explainer'], 1080, 1920, true, {
    description: 'A vertical film about the birdsong our cities are losing. Halftone birds, city cut-outs and rough hand-drawn lettering slide across blocks of bright colour, moving from song to traffic and ending on one small thing anyone can do: leave some water out.',
    deliverables: ['Vertical film (9:16)', '0:36'],
    shots: [
      shot('singing', 1, 'Without birds?', 'A pink cube unfolds into a collage of a parakeet and city buildings on yellow, with the words What does your city sound like without BIRDS?'),
      shot('singing', 2, 'Always singing', 'A strip of bird and city cut-outs slides across purple, with the words Someone is always SINGING'),
      shot('singing', 3, 'Year by year, quieter', 'Feathers fall over bands of bird cut-outs while the word QUIETER thins out'),
      shot('singing', 4, 'Just traffic', 'City blocks rise against red under a single outlined bird, with the words And then, just TRAFFIC'),
      shot('singing', 5, 'Lift your mood', 'Three birds grow from a line drawing to a halftone sparrow on pink, with the words Hearing a bird can LIFT your mood for hours'),
      shot('singing', 6, 'Leave some water out', 'A sparrow stands over water on green, with the words So leave some WATER out. Keep the music playing'),
    ],
    behindTheScenes: [
      bts('singing', 1, 'Turning the cubes', 'Working view of the opening collage, with 3D axes and wireframes on every turning cube', 1080, 1920),
      bts('singing', 2, 'Feathers and lettering', 'Working view of the QUIETER scene, with layer outlines around each letter, feather and bird strip', 1080, 1920),
      bts('singing', 3, 'Folding the sparrow', 'Working view of the closing scene, with the wireframes of the panels folding around the sparrow', 1080, 1920),
    ],
  }),
  project(17, 'ai-episode-1', 'Air India — Episode 1', 'Why happy customers come back', ['Explainer'], 1920, 1080, true, {
    description: 'The first film in an animated explainer series on customer experience at Air India. A friendly host introduces Net Promoter Score and why every touchpoint, from booking to baggage, shapes loyalty.',
    deliverables: ['Explainer series, episode 1 (16:9)', '3:38'],
  }),
  project(11, 'ai-episode-2', 'Air India — Episode 2', 'Promoters, passives and the cabin', ['Explainer'], 1920, 1080, true, {
    description: 'Episode two follows the cabin crew to show how promoters, passives and detractors are measured — balancing scales, seat maps and character animation keep the numbers human.',
    deliverables: ['Explainer series, episode 2 (16:9)', '4:10'],
  }),
  project(26, 'ai-episode-3', 'Air India — Episode 3', 'Listening at every step of the journey', ['Explainer'], 1920, 1080, true, {
    description: 'From the cockpit radar to post-flight surveys, episode three animates how passenger feedback is captured across the journey and turned into on-time, better-rated flights.',
    deliverables: ['Explainer series, episode 3 (16:9)', '4:38'],
  }),
  project(32, 'ai-episode-4', 'Air India — Episode 4', 'Measure, act, measure again', ['Explainer'], 1920, 1080, true, {
    description: 'The series closes on teamwork: isometric airport operations, turning gears and a framework that links every department to one goal — measure, act and measure again.',
    deliverables: ['Explainer series, episode 4 (16:9)', '4:21'],
  }),
  project(9, 'bloom-icas', 'Bloom iCAS', 'Catching incorrect healthcare claims', ['Explainer'], 1920, 1080, true, {
    description: 'An isometric explainer for iCAS, an AI system that audits healthcare claims. Leaking money, data stacks and a friendly robot build up to the results: higher detection of incorrect claims and faster decisions.',
    deliverables: ['Product explainer (16:9)', '2:14'],
  }),
  project(23, 'daa', 'DAA', 'Turning claim denials around', ['Explainer'], 1920, 1080, true, {
    description: 'A companion explainer on handling denied healthcare claims — documents are scanned, flagged and routed between hospitals and payers in a clean isometric system of paths and characters.',
    deliverables: ['Product explainer (16:9)', '2:48'],
  }),
  // ── Kinetic type & logo motion ──
  project(38, 'adidas', 'Adidas', 'Logo motion study', ['Kinetic Type'], 1080, 1080, false, {
    description: 'The three-stripe mark extrudes into 3D and spins through flat colour before settling back into the logo — a short loop about weight and rhythm.',
    deliverables: ['Square loop (1:1)', '0:03'],
  }),
  project(34, 'before-after', 'Before After', 'Sticker type that flips', ['Kinetic Type'], 1080, 1080, false, {
    description: 'Chunky green sticker lettering snaps between BEFORE and AFTER — a tight two-second loop built for transitions and reveals.',
    deliverables: ['Square loop (1:1)', '0:02'],
  }),
  project(37, 'behance', 'Behance', 'Logo motion study', ['Kinetic Type'], 1080, 1080, false, {
    description: 'The Be wordmark grows out of a plus-shaped wipe and bounces its accent into place — a quick, elastic logo sting.',
    deliverables: ['Square loop (1:1)', '0:03'],
  }),
  project(8, 'check', 'Check', 'Layered type, one click', ['Kinetic Type'], 1080, 1080, false, {
    description: 'A cursor clicks CHECK and the word multiplies into stacked, colour-shifted echoes before collapsing back into one bold sticker.',
    deliverables: ['Square loop (1:1)', '0:07'],
  }),
  project(16, 'connect-shapes', 'Connect Shapes', 'Numbers pulled on strings', ['Kinetic Type', 'Experiments'], 1920, 1080, false, {
    description: 'A countdown of 3D numerals — 8, 6, 4, 2 — each tethered by dozens of curved threads to a single point, revealing the vector handles behind the motion.',
    deliverables: ['Loop (16:9)', '0:10'],
  }),
  project(36, 'cred', 'CRED', 'Logo line reveal', ['Kinetic Type'], 1920, 1920, false, {
    description: 'A single line traces the CRED shield on violet, drawing the mark stroke by stroke until it locks into place.',
    deliverables: ['Square loop (1:1)', '0:05'],
  }),
  project(10, 'desire', 'Desire', 'Spoken word, in motion', ['Kinetic Type'], 1920, 1080, false, {
    description: 'Word-by-word captions with little ink flourishes animate the line "desire is the root cause of sorrow" — kinetic subtitles with personality.',
    deliverables: ['Kinetic captions (16:9)', '0:06'],
  }),
  project(33, 'google-maps', 'Google Maps', 'Logo motion study', ['Kinetic Type'], 1920, 1920, false, {
    description: 'The colourful map pin unfolds from a swirling ribbon of the brand colours and lands on the Google Maps lock-up.',
    deliverables: ['Square loop (1:1)', '0:04'],
  }),
  project(22, 'jetlee', 'Jetlee', 'A wall of type', ['Kinetic Type'], 1920, 1080, false, {
    description: 'Rows of JETLEEEEE in shifting colours scroll and stretch against each other, turning one word into a moving pattern.',
    deliverables: ['Loop (16:9)', '0:10'],
  }),
  project(24, 'netflix', 'Netflix', 'Letters at full scale', ['Kinetic Type'], 1080, 1080, false, {
    description: 'Giant, line-textured letters sweep past the frame one at a time — N, E, T, F, L, I, X — with red shadows snapping behind them.',
    deliverables: ['Square loop (1:1)', '0:03'],
  }),
  project(12, 'nothing-impossible', 'Nothing Impossible', 'Sticker type with a burst', ['Kinetic Type'], 1080, 1080, false, {
    description: 'NOTHING IMPOSSIBLE assembles letter by letter into a pink-and-yellow sticker, framed by a radiating burst on electric blue.',
    deliverables: ['Square loop (1:1)', '0:10'],
  }),
  project(13, 'numbers', 'Numbers', 'Digits drawn in loops', ['Kinetic Type', 'Experiments'], 1080, 1080, false, {
    description: 'Each numeral is drawn with a continuous looping stroke, like thread or icing, cycling through 7, 2, 1 and 3 on bright red.',
    deliverables: ['Square loop (1:1)', '0:06'],
  }),
  project(18, 'pepsi', 'Pepsi', 'Stacked wordmark motion', ['Kinetic Type'], 1080, 1080, false, {
    description: 'Five stacked PEPSI wordmarks wobble, stretch and drip into place on brand blue — a playful study in repetition.',
    deliverables: ['Square loop (1:1)', '0:04'],
  }),
  project(35, 'studio-02', 'Studio 02', 'Modular numerals', ['Kinetic Type'], 1920, 1920, false, {
    description: 'Digits built from a kit of circles, half-moons and rounded bars rearrange themselves from one number into the next.',
    deliverables: ['Square loop (1:1)', '0:05'],
  }),
  project(30, 'summer', 'Summer', 'Type that stretches', ['Kinetic Type'], 1080, 1080, false, {
    description: 'SUMMER duplicates into pastel layers that bend, stack and tumble around the frame before snapping back into one word.',
    deliverables: ['Square loop (1:1)', '0:03'],
  }),
  project(27, 'take-tin', 'Take Tin', '3D sticker type', ['Kinetic Type'], 1080, 1080, false, {
    description: 'Extruded TAKE TIN lettering pops up inside an orange sticker outline with a sunburst flash — chunky, tactile and loud.',
    deliverables: ['Square loop (1:1)', '0:03'],
  }),
  project(15, 'tudum', 'Tudum', 'Type with a rainbow drop', ['Kinetic Type'], 1080, 1080, false, {
    description: 'TUDUM lands with a rainbow fan of rays beneath it, timed like the sound it is named after.',
    deliverables: ['Square loop (1:1)', '0:07'],
  }),
  project(21, 'type-2', 'More Love', 'Bubbly sticker type', ['Kinetic Type'], 1080, 1080, false, {
    description: 'MORE LOVE wobbles inside a layered pink-and-blue bubble, letters swapping and bouncing in a soft, squishy loop.',
    deliverables: ['Square loop (1:1)', '0:04'],
  }),
  project(28, 'zero', 'Zero', 'From square to circle', ['Kinetic Type', 'Experiments'], 1920, 1080, false, {
    description: 'A chain of green tiles counts its way along a curved path, morphing from squares into circles in a smooth trailing echo.',
    deliverables: ['Loop (16:9)', '0:10'],
  }),
  // ── Experiments ──
  project(25, 'study-01', 'Study #01', 'Letters with physics', ['Experiments'], 1536, 1920, false, {
    description: 'Pill-shaped letter tokens in black, white and red tumble and jostle on yellow — a portrait study in simulated weight and collision.',
    deliverables: ['Portrait loop (4:5)', '0:08'],
  }),
  project(29, '2020-tax-independence', '2020 Tax — Independence', '110 years on, we rise for fairness', ['Experiments'], 1080, 1920, true, {
    description: 'A vertical piece that pairs archival photographs with bold type on electric blue, connecting a moment from Irish history to a 2026 message about tax fairness.',
    deliverables: ['Vertical social film (9:16)', '0:27'],
  }),
  project(19, 'lovesick', 'LoveSick', 'A neon title reveal', ['Experiments'], 1920, 1080, true, {
    description: 'Red spotlights sweep through the dark until LOVESICK flickers on like a neon sign — a short, moody title sequence.',
    deliverables: ['Title sequence (16:9)', '0:07'],
  }),
  project(31, 'numbers-2', 'Numbers II', 'Rings of letters', ['Experiments'], 1920, 1080, true, {
    description: 'Concentric rings of letters and numbers rotate at different speeds, spelling EVERYTHING as they align and drift apart.',
    deliverables: ['Loop (16:9)', '0:06'],
  }),
  project(7, 'rock', 'Rock', 'Bounce', ['Experiments'], 1080, 1080, true, {
    description: 'A glowing ball bounces across a range of glassy 3D crystal rocks under the word BOUNCE — a study in light, material and timing.',
    deliverables: ['Square loop (1:1)', '0:08'],
  }),
  project(5, 'shapes-play', 'Shapes Play', 'Geometry in transition', ['Experiments'], 1920, 1080, true, {
    description: 'A four-point star opens into a checkerboard tunnel, then concentric rings, then a single dot — a chain of seamless shape transitions.',
    deliverables: ['Loop (16:9)', '0:10'],
  }),
  project(20, 'terry-cube-01', 'Terry Cube 01', 'A 3D model of manual therapy', ['Experiments'], 1920, 1080, true, {
    description: 'An isometric data cube that slides apart layer by layer to explain a manual-therapy framework — force parameters, structure and function levels, and contextual factors.',
    deliverables: ['3D infographic (16:9)', '0:37'],
  }),
].sort((a, b) => a.order - b.order);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const toCategorySlug = (c: string) => c.toLowerCase().replace(/\s+/g, '-');

/** Full-screen showreel shown at the top of the Work page (undefined = no reel section). */
export type Showreel = { src: string; poster?: string; width: number; height: number; title: string; alt: string };
export const showreel: Showreel | undefined = {
  src: FILM('showreel'),
  poster: M('showreel', 'poster.jpg'),
  width: 1920,
  height: 1080,
  title: 'Showreel 2026',
  alt: 'Gokul — motion design showreel 2026',
};
