// Art & Craft store — seeds + admin add/edit/delete (see linkStore.ts).
import { createLinkStore, LinkItem } from "./linkStore";

export const ART_BASE = "https://2025akshat-lang.github.io/Akshat";

const SEED: LinkItem[] = [
  {
    id: "artandcraft",
    title: "Art and Craft",
    url: `${ART_BASE}/Art%20and%20craft.html`,
    category: "Interactive",
    subtitle: "Interactive creative module",
    badge: "Interactive",
    icon: "🎨",
    accent: "#f472b6",
    createdAt: "2025-09-01",
  },
];

export const artStore = createLinkStore("knowledgeos_artcraft_v1", SEED);
