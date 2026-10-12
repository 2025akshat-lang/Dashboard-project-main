// Burger-menu grouping. Only decides WHERE a section appears in the menu.
// Sections themselves still come from DASHBOARD_CONTAINERS (config/content.ts):
//  - enabled:false there  -> hidden from the menu too
//  - id not listed below  -> shows up automatically under "More"
export interface MenuGroup {
  title: string;
  ids: string[];
}

export const MENU_GROUPS: MenuGroup[] = [
  { title: "Learn", ids: ["studymaterials", "pdfreader", "futureprojects", "artcraft"] },
  { title: "Science Labs", ids: ["simulations", "practicals", "playground", "chemtoolkit"] },
  { title: "Exam & Practice", ids: ["mocktest", "govtexam", "analytics"] },
  { title: "Tools & Teaching", ids: ["codesnippet", "stemclassroom"] },
];
