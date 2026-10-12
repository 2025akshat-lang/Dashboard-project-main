// Simulations store — seeds + admin add/edit/delete (see linkStore.ts).
import { createLinkStore, LinkItem } from "./linkStore";

export const SIM_BASE = "https://2025akshat-lang.github.io/Akshat";

const SUB = "Class 9th Science Model";
const BADGE = "3D Simulation";

// Seed IDs are stable forever (never rename). thumbKey = hand-drawn SVG in SimulationsSection.
const seed = (id: string, title: string, file: string, category: string): LinkItem => ({
  id, title, url: `${SIM_BASE}/${file}`, category, subtitle: SUB, badge: BADGE,
  icon: "⌬", accent: "#06b6d4", thumbKey: id, createdAt: "2025-09-01",
});

const SEED: LinkItem[] = [
  seed("watercycle", "Water Cycle Model", "Water_cycle.html", "Physics / Geography"),
  seed("evaporation", "Evaporation vs Boiling", "Evaporation_Vs_boiling.html", "Chemistry"),
  seed("distillation", "Distillation Setup", "Distillation_setup.html", "Chemistry"),
  seed("crystallization", "Crystallization Process", "crystallization.html", "Chemistry"),
  seed("vacuum", "Vacuum Evaporation", "vaccum_evaporation.html", "Physics"),
  seed("mixture", "Mixture Analysis", "Mixture.html", "Chemistry"),
  seed("chromatography", "Paper Chromatography", "Chromatography.html", "Chemistry"),
  seed("sublimation", "Sublimation", "Sublimation.html", "Chemistry"),
  seed("mindmap", "Mind Map: Solutions", "Mindmapsolution.html", "Visual / Chemistry"),
];

export const simStore = createLinkStore("knowledgeos_simulations_v1", SEED);
