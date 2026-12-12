export const cadences = ['morning', 'evening', 'periodic', 'as-needed'] as const;
export type Cadence = (typeof cadences)[number];
export type ModuleId = 'hair' | 'nails' | 'face' | 'ent';

export const sources = {
  sinus: ['1177 · Sinusitis', 'https://www.1177.se/Stockholm/sjukdomar--besvar/oron-nasa-och-hals/infektioner-i-oron-nasa-och-hals/bihaleinflammation/'],
  turbinate: ['1177 · Turbinate surgery', 'https://www.1177.se/undersokning-behandling/operationer/operationer-av-oron-nasa-och-hals/operation-av-nasmusslor/'],
  rinse: ['CDC · Safe nasal rinsing', 'https://www.cdc.gov/naegleria/prevention/sinus-rinsing.html'],
  chronicSinus: ['Clinical guideline · Nasal irrigation for chronic rhinosinusitis', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8901942/'],
  hair: ['AAD · Healthy hair tips', 'https://www.aad.org/public/everyday-care/hair-scalp-care/hair/healthy-hair-tips'],
  hairLoss: ['1177 · Hair loss', 'https://www.1177.se/sjukdomar--besvar/hud-har-och-naglar/harbotten-och-harsackar/haravfall/'],
  hairLossTreatment: ['AAD · Male pattern hair loss', 'https://www.aad.org/public/diseases/hair-loss/treatment/male-pattern-hair-loss-treatment'],
  styling: ['AAD · Hairstyle tension', 'https://www.aad.org/public/diseases/hair-loss/causes/hairstyles'],
  nails: ['AAD · Healthy nail tips', 'https://www.aad.org/public/everyday-care/nail-care-secrets/basics/healthy-nail-tips'],
  manicure: ['AAD · Manicure safety', 'https://www.aad.org/public/everyday-care/nail-care-secrets/basics/pedicures/manicure-pedicure-safety'],
  face: ['AAD · Face washing', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101'],
  skin: ['AAD · Everyday skin care', 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/healthier-looking-skin'],
  sun: ['AAD · Applying sunscreen', 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen'],
  acne: ['1177 · Acne medicines', 'https://www.1177.se/undersokning-behandling/behandling-med-lakemedel/lakemedel-utifran-diagnos/lakemedel-vid-akne/'],
  acneGuideline: ['NICE · Acne management', 'https://www.nice.org.uk/guidance/ng198/chapter/Recommendations'],
  acneHair: ['AAD · Hair products and breakouts', 'https://www.aad.org/public/diseases/acne/causes/hair-products'],
  acneHabits: ['AAD · Acne care habits', 'https://www.aad.org/public/diseases/acne/skin-care/habits-stop'],
} as const;

export interface Step<SupplyId extends string = string> {
  id: string;
  title: string;
  action: string;
  kind: 'core' | 'optional' | 'conditional';
  why: string;
  basis: 'guidance' | 'preference';
  supplies?: readonly SupplyId[];
  precaution?: string;
  source?: keyof typeof sources;
}

export interface Routine<SupplyId extends string = string> {
  id: Cadence;
  timing: string;
  steps: readonly Step<SupplyId>[];
}

export interface Supply {
  id: string;
  title: string;
  kind: 'Product' | 'Equipment';
}

export interface CareModule<SupplyId extends string = string> {
  id: ModuleId;
  title: string;
  subtitle: string;
  routines: readonly Routine<SupplyId>[];
  inventory: readonly (Supply & { id: SupplyId })[];
  experiment: {
    id: string;
    title: string;
    hypothesis: string;
    variable: string;
    prompt: string;
    stop: string;
  };
  escalation: string;
}

/** Qualify step and supply IDs so modules can evolve independently. */
export function preferenceId(moduleId: ModuleId, id: string): string {
  return `${moduleId}/${id}`;
}
