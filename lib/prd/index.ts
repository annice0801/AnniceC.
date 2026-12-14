// 各專案的產品需求文件（PRD），/projects/[slug]/prd 從這裡讀取
import { blueprintflowPrd } from "./blueprintflow";
import { collabOfficePrd } from "./collab-office";
import { islandCoffeePrd } from "./island-coffee";
import { jargonbridgePrd } from "./jargonbridge";
import { offermatePrd } from "./offermate";
import { panelPcPrd } from "./panel-pc";
import { parentingLabPrd } from "./parenting-lab";
import { tasteTracePrd } from "./taste-trace";
import { yieldtruthPrd } from "./yieldtruth";

const prds = [parentingLabPrd, offermatePrd, tasteTracePrd, collabOfficePrd, blueprintflowPrd, jargonbridgePrd, yieldtruthPrd, islandCoffeePrd, panelPcPrd];

export function getPrd(slug: string) {
  return prds.find((p) => p.slug === slug);
}

export type { Prd } from "./types";
