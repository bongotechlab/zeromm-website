import type { Photo } from "@/types/content";

/**
 * Photography library — the single source of every image on the site.
 *
 * Files live in `public/images/<key>.jpg` and are downloaded from Unsplash
 * (free to use under the Unsplash License) by `npm run images`.
 * To use real project photography, replace the file and update `alt`;
 * set `unsplash` to null for photographs you own.
 */
type Shape = "landscape" | "portrait" | "wide";

interface LibraryEntry {
  /** Unsplash photo id (the part after `photo-`), or null for own photography. */
  unsplash: string | null;
  shape: Shape;
  alt: string;
}

export const SHAPES: Record<Shape, { width: number; height: number }> = {
  landscape: { width: 2000, height: 1333 },
  portrait: { width: 1400, height: 1750 },
  wide: { width: 2400, height: 1350 },
};

export const library = {
  hero: {
    unsplash: "1600585154084-4e5fe7c39198",
    shape: "wide",
    alt: "Open-plan living room with a stone-clad fireplace wall, warm timber panelling and a deep sofa opening onto a terrace",
  },
  heroInset: {
    unsplash: "1602872030219-ad2b9a54315c",
    shape: "portrait",
    alt: "Floating timber stair above a dining table in a double-height white room",
  },
  philosophy: {
    unsplash: "1618219908412-a29a1bb7b86e",
    shape: "portrait",
    alt: "Narrow room with a slatted timber ceiling, herringbone floor and soft daylight",
  },
  closing: {
    unsplash: "1618221195710-dd6b41faaea6",
    shape: "wide",
    alt: "Warm living room with a long clerestory window, low sofa and timber coffee table",
  },
  aboutHero: {
    unsplash: "1600573472550-8090b5e0745e",
    shape: "wide",
    alt: "Double-height room with a glass and timber stair, full-height glazing and a pool beyond",
  },
  aboutWorkshop: {
    unsplash: "1426927308491-6380b6a9936f",
    shape: "landscape",
    alt: "Wall of hand planes, chisels and saws arranged on timber racks in a joinery workshop",
  },
  solaceCover: {
    unsplash: "1604014237800-1c9102c219da",
    shape: "wide",
    alt: "Living and dining space with a timber feature wall, grey stone fireplace and a terrace through sliding glass",
  },
  solaceLiving: {
    unsplash: "1600607687939-ce8a6c25118c",
    shape: "landscape",
    alt: "Living room with a full-height timber wall, pale sofa and floor-to-ceiling black-framed glazing",
  },
  solaceDetail: {
    unsplash: "1600566752355-35792bedcfea",
    shape: "portrait",
    alt: "Dark stone bathroom with a freestanding tub lit by a high slot window",
  },
  solaceBedroom: {
    unsplash: "1600607687644-c7171b42498f",
    shape: "landscape",
    alt: "Calm bedroom with layered grey linen and black-framed doors opening to greenery",
  },
  solaceBath: {
    unsplash: "1620626011761-996317b8d101",
    shape: "landscape",
    alt: "Bright bathroom with a freestanding bath, wall-mounted basin taps and plants by the window",
  },
  atriaCover: {
    unsplash: "1600585152220-90363fe7e115",
    shape: "landscape",
    alt: "Kitchen with oak cabinetry, a white island, oak stools and three black pendants",
  },
  atriaDining: {
    unsplash: "1617806118233-18e1de247200",
    shape: "landscape",
    alt: "Dining room with emerald velvet chairs, a round mirror and pale walls",
  },
  atriaKitchen: {
    unsplash: "1600607686527-6fb886090705",
    shape: "portrait",
    alt: "Compact white and oak kitchen with pendants over a breakfast bar",
  },
  atriaBedroom: {
    unsplash: "1617325247661-675ab4b64ae2",
    shape: "landscape",
    alt: "Low timber bed base with white and blush linen against a plain wall",
  },
  oakCover: {
    unsplash: "1600566753104-685f4f24cb4d",
    shape: "landscape",
    alt: "Living room with a pale timber panelled wall framing a linear fireplace",
  },
  oakKitchen: {
    unsplash: "1556912167-f556f1f39fdf",
    shape: "landscape",
    alt: "Kitchen island in warm timber with marble top, white cabinets and globe pendants",
  },
  oakDining: {
    unsplash: "1600210491892-03d54c0aaf87",
    shape: "portrait",
    alt: "Living and dining room under exposed timber beams with arched black windows",
  },
  oakDetail: {
    unsplash: "1586208958839-06c17cacdf08",
    shape: "landscape",
    alt: "Deep green shaker cabinetry beside white upper cupboards and a built-in oven",
  },
  formCover: {
    unsplash: "1531973576160-7125cd663d86",
    shape: "wide",
    alt: "Large open-plan office with linear lights across an exposed ceiling and long rows of desks",
  },
  formStudio: {
    unsplash: "1497366811353-6870744d04b2",
    shape: "landscape",
    alt: "Industrial office with concrete ceiling, steel-framed glazing and a long meeting table",
  },
  formMeeting: {
    unsplash: "1497366754035-f200968a6e72",
    shape: "portrait",
    alt: "Glass-walled meeting room in black steel frames with a low sofa and floor lamp",
  },
  formLounge: {
    unsplash: "1524758631624-e2822e304c36",
    shape: "landscape",
    alt: "Breakout lounge with pale timber shelving, soft chairs and black task lamps",
  },
  siennaCover: {
    unsplash: "1555396273-367ea4eb4db5",
    shape: "landscape",
    alt: "Long bright café dining room with timber tables, pendant lights and tall windows",
  },
  siennaBar: {
    unsplash: "1453614512568-c4024d13c247",
    shape: "landscape",
    alt: "Café counter with an espresso machine, open shelving and warm bulb pendants",
  },
  siennaSeating: {
    unsplash: "1509042239860-f550ce710b93",
    shape: "portrait",
    alt: "Cups of flat white on a timber table beside potted plants",
  },
  siennaDetail: {
    unsplash: "1521017432531-fbd92d768814",
    shape: "landscape",
    alt: "Café interior with long timber tables, dark shelving and hanging lights",
  },
  atelierCover: {
    unsplash: "1567401893414-76b7b1e5a7a5",
    shape: "landscape",
    alt: "Boutique display wall of folded and hanging garments on timber and steel shelving",
  },
  atelierRail: {
    unsplash: "1555529669-e69e7aa0ba9a",
    shape: "landscape",
    alt: "Hand selecting a garment from a hanging rail in a showroom",
  },
  atelierLounge: {
    unsplash: "1618220179428-22790b461013",
    shape: "portrait",
    alt: "Fitting lounge with a curved armchair, round mirror and plants",
  },
  atelierDetail: {
    unsplash: "1441986300917-64674bd600d8",
    shape: "landscape",
    alt: "Retail display with shelving, pendant lamps and hanging menswear",
  },
  nadiCover: {
    unsplash: "1600210492493-0946911123ea",
    shape: "landscape",
    alt: "Covered verandah with a timber ceiling, leather sofa and full-height glazing to the garden",
  },
  nadiLiving: {
    unsplash: "1600210492486-724fe5c67fb0",
    shape: "landscape",
    alt: "Sunlit living room with white walls, leather seating and plants",
  },
  nadiBedroom: {
    unsplash: "1582719478250-c89cae4dc85b",
    shape: "portrait",
    alt: "Bedroom with timber shutters and doors folded open to tropical greenery",
  },
  nadiDetail: {
    unsplash: "1616593969747-4797dc75033e",
    shape: "portrait",
    alt: "Balcony corner with a cane armchair, ottoman and hanging plants",
  },
  saltgrainCover: {
    unsplash: "1517248135467-4c7edcad34c4",
    shape: "landscape",
    alt: "Restaurant dining room in dark timber with banquettes and warm pendant lights",
  },
  saltgrainDining: {
    unsplash: "1552566626-52f8b828add9",
    shape: "landscape",
    alt: "Busy restaurant with timber tables, leather chairs and an open kitchen",
  },
  saltgrainBar: {
    unsplash: "1514933651103-005eec06c04b",
    shape: "portrait",
    alt: "Dimly lit bar with reclaimed timber counter, stools and backlit shelves",
  },
  ledgerCover: {
    unsplash: "1606744824163-985d376605aa",
    shape: "landscape",
    alt: "Dark green lounge with an arched niche, a grey armchair and a single floor lamp",
  },
  ledgerMeeting: {
    unsplash: "1517502884422-41eaead166d4",
    shape: "landscape",
    alt: "Meeting room with a solid timber table, leather chairs and a city view",
  },
  ledgerDetail: {
    unsplash: "1572297794908-f2ee5a2930d6",
    shape: "portrait",
    alt: "Moulded leather chair under a warm spotlight",
  },
  riverlineCover: {
    unsplash: "1600585154363-67eb9e2e2099",
    shape: "landscape",
    alt: "Contemporary building at dusk with timber cladding and glowing vertical windows",
  },
  riverlineShow: {
    unsplash: "1600566753151-384129cf4e3e",
    shape: "landscape",
    alt: "Show apartment living room opening onto a pool terrace",
  },
  riverlineKitchen: {
    unsplash: "1622372738946-62e02505feb3",
    shape: "portrait",
    alt: "Kitchen with dark cabinetry, timber-lined wall unit and a stone island",
  },
  serviceResidential: {
    unsplash: "1600573472591-ee6b68d14c68",
    shape: "portrait",
    alt: "Bedroom with a reading chair and full-height glazing onto trees",
  },
  serviceCommercial: {
    unsplash: "1538688525198-9b88f6f53126",
    shape: "portrait",
    alt: "Lounge with exposed brick, timber floor and grey upholstered seating",
  },
  serviceOffice: {
    unsplash: "1604328698692-f76ea9498e76",
    shape: "portrait",
    alt: "Bright office lounge with glazing, shelving and plants",
  },
  serviceHospitality: {
    unsplash: "1554118811-1e0d58224f24",
    shape: "portrait",
    alt: "Café with chalkboard walls, timber counter and plants",
  },
  serviceRetail: {
    unsplash: "1528698827591-e19ccd7bc23d",
    shape: "portrait",
    alt: "Shopfront with deep blue frames and lamps displayed in the window",
  },
  serviceTurnkey: {
    unsplash: "1600566753376-12c8ab7fb75b",
    shape: "portrait",
    alt: "Contemporary house at dusk with timber screens and a lit interior",
  },
  serviceJoinery: {
    unsplash: "1626081063434-79a2169791b1",
    shape: "portrait",
    alt: "Carpenter measuring a timber board with a steel tape",
  },
  serviceRenovation: {
    unsplash: "1581858726788-75bc0f6a952d",
    shape: "portrait",
    alt: "Empty room with timber floor and a track light, ready for renovation",
  },
  teamNusrat: {
    unsplash: "1503387762-592deb58ef4e",
    shape: "portrait",
    alt: "Hands drawing a floor plan with a scale rule on a drafting table",
  },
  teamTanvir: {
    unsplash: "1504148455328-c376907d081c",
    shape: "portrait",
    alt: "Cordless drill resting on a stripped floor during site works",
  },
  teamFarah: {
    unsplash: "1513161455079-7dc1de15ef3e",
    shape: "portrait",
    alt: "Styled green cabinet with dried grasses and framed botanical prints",
  },
  teamImran: {
    unsplash: "1611021061285-16c871740efa",
    shape: "portrait",
    alt: "Craftsperson shaping a timber piece by hand",
  },
  articleMonsoon: {
    unsplash: "1445116572660-236099ec97a0",
    shape: "landscape",
    alt: "Table by a large window wrapped in green foliage",
  },
  articleReveal: {
    unsplash: "1600607688066-890987f18a86",
    shape: "landscape",
    alt: "Bathroom where a timber vanity meets marble walls with clean, trimless joints",
  },
  articleBoq: {
    unsplash: "1587614382346-4ec70e388b28",
    shape: "landscape",
    alt: "Laptop, notebook and coffee on a marble table during planning",
  },
  articleGenerations: {
    unsplash: "1560185007-cde436f6a4d0",
    shape: "landscape",
    alt: "Family living and dining room with a long table and soft armchairs",
  },
} satisfies Record<string, LibraryEntry>;

export type PhotoKey = keyof typeof library;

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

export function photo(key: PhotoKey): Photo {
  const entry: LibraryEntry = library[key];
  const size = SHAPES[entry.shape];
  return {
    src: `/images/${kebab(key)}.jpg`,
    alt: entry.alt,
    width: size.width,
    height: size.height,
    credit: entry.unsplash ? `https://unsplash.com/photos/${entry.unsplash}` : "Studio photography",
  };
}
