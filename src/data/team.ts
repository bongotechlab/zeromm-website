import type { TeamMember } from "@/types/content";
import { photo } from "@/data/photography";

/**
 * Team — FICTIONAL PEOPLE for the demo. Photographs show each person's
 * working environment rather than a face, so no real person is presented
 * as a team member.
 */
export const team: TeamMember[] = [
  {
    name: "Nusrat Kabir",
    role: "Founder and Principal",
    bio: "Nusrat trained as an architect and spent six years detailing hotel interiors in Singapore before returning to Dhaka to start the studio. She leads every concept and still draws the first plan of each project by hand.",
    background: ["Architect by training", "Six years in hospitality interiors, Singapore", "Leads concept design"],
    focus: "Concept, space planning, client relationships",
    image: photo("teamNusrat"),
    isSample: true,
  },
  {
    name: "Tanvir Rahman",
    role: "Director of Delivery",
    bio: "A civil engineer with fifteen years of fit-out experience across Dhaka and Chattogram, Tanvir runs our site teams, programmes and budgets. He is the reason our handovers happen on the date we promise.",
    background: ["Civil engineer", "Fifteen years in fit-out and construction", "Leads site, cost and programme"],
    focus: "Execution, BOQs, site management",
    image: photo("teamTanvir"),
    isSample: true,
  },
  {
    name: "Farah Haque",
    role: "Associate, Interiors",
    bio: "Farah leads residential projects and looks after the studio's material library: more than six hundred samples of stone, timber, textiles and plaster, most of them sourced in Bangladesh.",
    background: ["Interior designer", "Specialist in textiles and finishes", "Runs the material library"],
    focus: "Residential interiors, materials, styling",
    image: photo("teamFarah"),
    isSample: true,
  },
  {
    name: "Imran Chowdhury",
    role: "Head of Workshop",
    bio: "Imran started as an apprentice carpenter at sixteen and now runs our Savar workshop of twenty-two craftspeople. Every shop drawing passes his bench before timber is cut.",
    background: ["Master carpenter", "Twenty years at the bench", "Runs the Savar joinery workshop"],
    focus: "Joinery, prototyping, finishing",
    image: photo("teamImran"),
    isSample: true,
  },
];
