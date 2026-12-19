import type { Article } from "@/types/content";
import { photo } from "@/data/photography";

/** Journal — FICTIONAL EDITORIAL ARTICLES written for the demo. */
export const articles: Article[] = [
  {
    slug: "designing-for-the-monsoon",
    title: "Designing for the monsoon, not against it",
    dek: "Why we choose materials for July, not for the day of the photo shoot.",
    category: "Climate",
    author: "Nusrat Kabir",
    date: "2026-07-14",
    readingMinutes: 6,
    image: photo("articleMonsoon"),
    body: [
      {
        paragraphs: [
          "Every year, somewhere around the middle of June, the air in Dhaka changes. Walls start to sweat, wardrobes smell faintly of damp, and lacquered doors that closed perfectly in February begin to stick. A home designed for the dry months fails quietly in the wet ones.",
          "We think of humidity as a design brief, not a defect. It shapes what we specify, how we detail joints, and where we put air.",
        ],
      },
      {
        heading: "Materials that breathe",
        paragraphs: [
          "Lime and clay plasters absorb moisture when the air is wet and release it when it dries. Oiled timber can be refreshed with a cloth; lacquered timber has to be stripped. Honed stone hides water marks that polished stone shows. None of these are exotic choices. They are simply the ones that still look good after three monsoons.",
        ],
      },
      {
        heading: "Air before air conditioning",
        paragraphs: [
          "Where a plan allows, we line up openings so that air can cross a room. Wardrobes get ventilated plinths and slotted backs. Bathrooms get extraction that runs on a humidity sensor, not a switch people forget. Air conditioning still matters, but it should not be the only thing keeping a home dry.",
        ],
      },
    ],
    isSample: true,
  },
  {
    slug: "the-zero-millimetre-reveal",
    title: "The zero-millimetre reveal",
    dek: "The joint we named the studio after, and why it is so hard to build.",
    category: "Material",
    author: "Imran Chowdhury",
    date: "2026-05-02",
    readingMinutes: 5,
    image: photo("articleReveal"),
    body: [
      {
        paragraphs: [
          "Most interiors are full of small cover strips: skirting boards, architraves, beads of silicone. They exist because two materials met imperfectly and something had to hide the gap.",
          "A zero-millimetre reveal has nothing to hide behind. Plaster meets timber, or stone meets stone, in a single clean line. To build it, the wall must be straight, the timber must be stable, and both trades must work to the same drawing.",
        ],
      },
      {
        heading: "Decided on paper",
        paragraphs: [
          "You cannot improvise a detail like this on site. It is drawn at 1:1, agreed with the carpenter, and set out before the plasterer arrives. That discipline, deciding everything before anyone picks up a tool, is what the name of the studio is really about.",
        ],
      },
    ],
    isSample: true,
  },
  {
    slug: "how-we-write-a-boq",
    title: "How we write a bill of quantities you can actually read",
    dek: "Itemised, in BDT, with the exclusions on the first page.",
    category: "Process",
    author: "Tanvir Rahman",
    date: "2026-03-18",
    readingMinutes: 7,
    image: photo("articleBoq"),
    body: [
      {
        paragraphs: [
          "Most of the arguments we have heard about interior projects in Bangladesh come down to one thing: the client and the contractor had a different picture of what the price included.",
          "Our bills of quantities are long because they are specific. Every cabinet, light, socket and square foot of plaster is a line, with a unit rate in BDT. The first page lists what is not included, from air-conditioning units to curtains, so nobody discovers it in month four.",
        ],
      },
      {
        heading: "Changes, priced before they happen",
        paragraphs: [
          "Clients change their minds; that is part of designing a home. We price every change in writing before it is built, and you approve it, so the final account matches what you expected.",
        ],
      },
    ],
    isSample: true,
  },
  {
    slug: "rooms-for-three-generations",
    title: "Rooms for three generations",
    dek: "Designing apartments where grandparents, parents and children all feel at home.",
    category: "Living",
    author: "Farah Haque",
    date: "2026-01-22",
    readingMinutes: 6,
    image: photo("articleGenerations"),
    body: [
      {
        paragraphs: [
          "Many of the families we work with live with parents or plan to. That changes the plan more than any style decision: step-free bathrooms, a bedroom near the entrance, a quiet corner for prayer, a dining table that seats twelve on a Friday.",
        ],
      },
      {
        heading: "Accessible without looking clinical",
        paragraphs: [
          "Grab rails can be part of a towel rail or a timber handrail. A shower can be level with the floor and still beautiful. Wider doors are simply more generous. Designing for an older family member almost always makes a home better for everyone else too.",
        ],
      },
    ],
    isSample: true,
  },
];
