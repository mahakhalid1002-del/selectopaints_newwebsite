import { Product } from '../types';
import { getCatalogSheet } from './catalogTechnicalSheets';

export type SheetIcon =
  | 'shield'
  | 'droplets'
  | 'badge'
  | 'wind'
  | 'home'
  | 'spark'
  | 'clock'
  | 'sun'
  | 'rain'
  | 'lock'
  | 'layers'
  | 'brush';

export interface SheetFeature {
  title: string;
  detail?: string;
  icon?: SheetIcon;
}

export interface SheetSection {
  title: string;
  steps: string[];
}

export interface SheetSpec {
  label: string;
  value: string;
  /** verified = supplied sheet or another published Selecto figure. guidance = practice, not a measurement. */
  kind?: 'verified' | 'guidance' | 'unconfirmed';
}

export interface TechnicalSheet {
  productId: string;
  /** True only when the wording comes from a supplied Selecto technical sheet. */
  supplied: boolean;
  accent: string;
  kicker: string;
  headline: string;
  summary: string;
  scope?: string;
  features: SheetFeature[];
  specs: SheetSpec[];
  surfaceIntro?: string;
  surfaceSections: SheetSection[];
  application: string[];
  applicationCues?: string[];
  tools?: string[];
  safety: string[];
  storage: string[];
  footerNotes: string[];
  /** Spec fields that were not on a supplied sheet and are not published elsewhere. */
  unpublished: string[];
}

const SURFACE_INTRO =
  'Surface must be free from dust, dirt, grease, oil, heavy shoot, chalk, etc. Remove all Old, flaking, loose paint to avoid adhesion problem.';

const SAFETY = [
  'Use protective equipment while application e.g. Apron, Gloves, Protective Glasses and Dust Mask.',
  'Ensure adequate ventilation during application.',
  'In case of Eye Splashes, wash with plenty of Fresh Water and consult medical advice.',
  'In case of skin contact, wash with plenty of water. In case of skin irritation (Sensitive Skin), obtain medical advice.',
  'In case of ingestion, do not induce vomiting. Drink plenty of Milk/Water and immediately consult a physician.',
];

const STORAGE_BELOW_40 = 'Store the product below 40 °C and avoid direct sunlight for a longer period.';

const APPLICATION_CUES = [
  'Stir well before use',
  'Use quality brush or roller',
  'Allow proper drying time',
  'Best results with recommended coats',
];

const suppliedSheets: TechnicalSheet[] = [
  {
    productId: 'stain-guard',
    supplied: true,
    accent: '#6b2d22',
    kicker: 'Premium',
    headline: 'For walls and ceilings. Washable and durable.',
    summary:
      'SELECTO Premium Stain Guard is a specially formulated acrylic emulsion with outstanding best quality for interior surfaces application. It is low VOC interior premium paint specially formulated to repel the stains like ketchup, coffee, tea and many others etc. Stains can be removed with soft damp cloth. It has excellent brush ability, flow, levelling, uniform film, it has long lasting durability. SELECTO Premium Stain Guard offering higher hiding and maximum protection ensures surfaces including brick work plaster cement and wall boards.',
    scope:
      'SELECTO PREMIUM STAIN GUARD is a specially formulated acrylic emulsion with outstanding best quality for interior surfaces application. It is low VOC interior premium paint specially formulated to repel the stains like ketchup, coffee, tea and many others etc. Stains can be removed with soft damp cloth. It has excellent brush ability, flow, levelling, uniform film, it has long lasting durability. SELECTO Premium Stain Guard offering higher hiding and maximum protection ensures surfaces including brick work plaster cement and wall boards.',
    features: [
      { title: 'Stain resistant', detail: 'Repels tough stains like ketchup, coffee, tea, and more.', icon: 'shield' },
      { title: 'Washable', detail: 'Easy to clean and maintain.', icon: 'droplets' },
      { title: 'Durable', detail: 'Superior hiding and long lasting protection.', icon: 'badge' },
      { title: 'Low odour', detail: 'Low odour formula for a pleasant painting experience.', icon: 'wind' },
      { title: 'Ideal for interiors', detail: 'Perfect for walls, ceilings and living spaces.', icon: 'home' },
    ],
    specs: [
      { label: 'Pack viscosity', value: '8–12 Poise @ 25 °C' },
      { label: 'Specific gravity', value: '1.28–1.34 (Depends on the Colors)' },
      { label: 'pH', value: '8.5 – 9.5' },
      { label: 'Drying time', value: '02 – 03 Hours (Depends on Temperature and Humidity)' },
      { label: 'Coverage', value: '10–13 m² / L / Coat (Depends on Surface Porosity)' },
      { label: 'Number of coats', value: '02 – 03' },
      { label: 'Solvent / cleaner', value: 'Water' },
    ],
    surfaceIntro: SURFACE_INTRO,
    surfaceSections: [
      {
        title: 'New surface preparation',
        steps: [
          'After Plastering, allow the surface to dry for minimum 12–15 weeks. Moisture contents must not exceed 15% in the plaster before application.',
          'After the wall is dry, apply one thin coat of Selecto Water Base Primer and allow dry for 02 – 03 Hours.',
          'Apply Wall Filling with suitable scrappers.',
          'Apply 2–3 coats of Selecto Premium Stain Guard with recommended intervals of time.',
        ],
      },
      {
        title: 'Old surface preparation',
        steps: [
          'Wire-brush the surface to remove flaking, loose Paint.',
          'Scuff with suitable sand paper.',
          'Dust off the powder with dry brush.',
          'Apply one thin coat of Selecto Water Base Wall Primer and allow drying.',
          'Apply Wall Filling with suitable scrappers.',
          'Apply 2–3 coats of Selecto Premium Stain Guard with recommended time intervals.',
        ],
      },
    ],
    application: [
      'For best results, apply 02 – 03 coats (Depends on surface porosity) of Selecto Premium Stain Guard with recommended time intervals.',
      'Do not apply "Thick Coats" to avoid brush marks.',
    ],
    applicationCues: APPLICATION_CUES,
    safety: SAFETY,
    storage: [STORAGE_BELOW_40],
    footerNotes: [
      'Superior hiding and coverage',
      'Smooth finish',
      'Strong adhesion',
      'Low VOC formula',
      'Beautifies your interiors',
    ],
    unpublished: [],
  },
  {
    productId: 'wall-filling',
    supplied: true,
    accent: '#d0126b',
    kicker: 'Premium',
    headline: 'Brilliant white. Smooth finish. Easy to apply.',
    summary:
      'SELECTO Premium Wall Filling is a water-based putty specially formulated to seal pores, smooth surfaces by filling porous, uneven spots and cracks. It provides a brilliant white finish, quick drying and excellent filling properties for a perfect base before topcoat application.',
    features: [
      { title: 'Excellent filling properties', icon: 'layers' },
      { title: 'Smooth finish', icon: 'spark' },
      { title: 'Quick drying', icon: 'clock' },
      { title: 'Interior use only', icon: 'home' },
    ],
    specs: [
      { label: 'Appearance', value: 'White Paste' },
      { label: 'Pack viscosity', value: '200–240 GMCM @ Gel Strength @ 30 °C' },
      { label: 'Specific gravity', value: '1.56–1.62' },
      { label: 'pH', value: '8.5 – 9.5' },
      { label: 'Drying time', value: '02 – 03 Hours (Depends on Temperature and Humidity)' },
      { label: 'Coverage', value: '04–05 m² / Kg / Coat (Depends on Surface Porosity)' },
      { label: 'Number of coats', value: '02 – 03' },
      { label: 'Solvent / cleaner', value: 'Water' },
    ],
    surfaceIntro: SURFACE_INTRO,
    surfaceSections: [
      {
        title: 'New surface preparation',
        steps: [
          'After Plastering, allow the surface to dry for minimum 12–15 weeks. Moisture contents must not exceed 15% in the plaster before application.',
          'After the wall is dry, apply one thin coat of Selecto Water Base Primer / Selecto Oil Base Wall Primer and allow drying.',
          'Apply Selecto Premium Wall Filling with scrapper.',
        ],
      },
      {
        title: 'Old surface preparation',
        steps: [
          'Wire-brush the surface to remove flaking, loose Paint.',
          'Scuff with suitable sand paper.',
          'Dust of the powder with dry brush.',
          'Apply one thin coat of Selecto Oil Base Wall Primer / Selecto Base Primer and allow drying.',
          'Apply Selecto Premium Wall Filling with suitable scrapper.',
        ],
      },
    ],
    application: [
      'For best results, apply 3 – 4 coats (Depends on surface porosity) of Selecto Premium Wall Filling with recommended time intervals.',
      'After proper drying, rub down with suitable sand paper to smooth the surface.',
    ],
    safety: SAFETY,
    storage: [
      STORAGE_BELOW_40,
      'As long as the container is firmly sealed, the material can be kept for 12-Months without deterioration.',
    ],
    footerNotes: [
      'Seals pores and cracks',
      'Smooth surface for perfect finish',
      'Water based and easy to apply',
      'Alkali resistant',
    ],
    unpublished: [],
  },
  {
    productId: 'weather-proof',
    supplied: true,
    accent: '#0e4d8a',
    kicker: 'Premium',
    headline: 'The exterior paint. Advanced protection. Lasting beauty.',
    summary:
      'SELECTO Premium Weather Proof is a specially formulated emulsion with outstanding best quality for exterior surfaces application. It gives tough and durable exterior coating suitable for all weather conditions. A blend of selective pigment, extenders and additives make it a brand top of its class. It has color lock technology. SELECTO Premium Weather Proof is recommended to use on Exterior surfaces.',
    scope:
      'SELECTO PREMIUM WEATHER PROOF is a specially formulated emulsion with outstanding best quality for exterior surfaces application. It gives tough & durable exterior coating suitable for all weather conditions. A blend of selective pigment, extenders and additives make it a brand top of its class. It has color lock technology. SELECTO Premium Weather Proof is recommended to use on Exterior surfaces.',
    features: [
      { title: 'Sun proof', detail: 'Protects surfaces from harsh sunlight and prevents color fading.', icon: 'sun' },
      { title: 'Rain proof', detail: 'Creates a water-resistant barrier against rain and moisture.', icon: 'rain' },
      { title: 'Anti fungus', detail: 'Resists fungus, algae and mold for a cleaner surface.', icon: 'shield' },
      { title: 'Color lock technology', detail: 'Keeps your walls vibrant and fresh for a longer period.', icon: 'lock' },
      { title: 'Excellent coverage', detail: 'Smooth finish with excellent hiding and long lasting performance.', icon: 'layers' },
    ],
    specs: [
      { label: 'Pack viscosity', value: '24–34 Poise @ 25 °C' },
      { label: 'Specific gravity', value: '1.34–1.46 (Depends on the Colors)' },
      { label: 'pH', value: '8.5 – 9.5' },
      { label: 'Drying time', value: '02 – 03 Hours (Depends on Temperature and Humidity)' },
      { label: 'Coverage', value: '13–15 m² / L / Coat (Depends on Surface Porosity)' },
      { label: 'Number of coats', value: '03 – 04' },
      { label: 'Solvent / cleaner', value: 'Water' },
    ],
    surfaceIntro: SURFACE_INTRO,
    surfaceSections: [
      {
        title: 'New surface preparation',
        steps: [
          'After Plastering, allow the surface to dry for minimum 12–15 weeks. Moisture contents must not exceed 15% in the plaster before application.',
          'After the wall is dry, apply one thin coat of SELECTO Exterior Water Base Primer and allow dry for 02 – 03 Hours.',
          'Apply 2–3 coats of SELECTO PREMIUM WEATHER PROOF with recommended intervals of time.',
        ],
      },
      {
        title: 'Old surface preparation',
        steps: [
          'Wire-brush the surface to remove flaking, loose Paint.',
          'Scuff with suitable sand paper.',
          'Dust of the powder with dry brush.',
          'Apply one thin coat of SELECTO Exterior Water Base Wall Primer and allow drying.',
          'Apply 2–3 coats of SELECTO PREMIUM WEATHER PROOF with recommended time intervals.',
        ],
      },
    ],
    application: [
      'For best results, apply 03 – 04 coats (Depends on surface porosity) of SELECTO Premium Weather Proof with recommended time intervals.',
      'Do not apply "Thick Coats" to avoid brush marks.',
    ],
    applicationCues: APPLICATION_CUES,
    safety: SAFETY,
    storage: [STORAGE_BELOW_40],
    footerNotes: [
      'Tough and durable long lasting protection',
      'Eco friendly low odour',
      'Weathers and protects your home',
      'Premium quality you can trust',
    ],
    unpublished: [],
  },
  {
    productId: 'wall-emulsion',
    supplied: true,
    accent: '#e4570e',
    kicker: 'Premium',
    headline: 'For walls and ceilings. Extra coverage and smooth finish.',
    summary:
      'SELECTO Premium Wall Emulsion is a PVA Co-Polymer based good quality Emulsion for all normal interior masonry surfaces. It offers excellent adhesion, better hiding and smooth finish, making it ideal for homes, offices and commercial spaces.',
    features: [
      { title: 'Excellent adhesion', icon: 'shield' },
      { title: 'Better hiding and coverage', icon: 'layers' },
      { title: 'Smooth finish', icon: 'spark' },
      { title: 'Ideal for interiors', icon: 'home' },
    ],
    specs: [
      { label: 'Pack viscosity', value: '32–42 Poise @ 25 °C' },
      { label: 'Specific gravity', value: '1.5–1.62 (Depends on the Colors)' },
      { label: 'pH', value: '8.5 – 9.5' },
      { label: 'Drying time', value: '02 – 03 Hours (Depends on Temperature and Humidity)' },
      { label: 'Coverage', value: '12–14 m² / L / Coat (Depends on Surface Porosity)' },
      { label: 'Number of coats', value: '02 – 03' },
      { label: 'Solvent / cleaner', value: 'Water' },
    ],
    surfaceIntro: SURFACE_INTRO,
    surfaceSections: [
      {
        title: 'New surface preparation',
        steps: [
          'After Plastering, allow the surface to dry for minimum 12–15 weeks. Moisture contents must not exceed 15% in the plaster before application.',
          'After the wall is dry, apply one thin coat of Selecto Interior Water Base Primer / Selecto Oil Base Wall Primer and allow drying.',
          'Apply 2–3 coats of Selecto Wall Filling and allow drying.',
          'Apply 2–3 coats of Selecto Premium Wall Emulsion with recommended time intervals.',
        ],
      },
      {
        title: 'Old surface preparation',
        steps: [
          'Wire-brush the surface to remove flaking, loose Paint.',
          'Scuff with suitable sand paper.',
          'Dust of the powder with dry brush.',
          'Apply one thin coat of Selecto Interior Water Base Wall Primer or Selecto Oil Base Primer and allow drying.',
          'Apply 2–3 Coats of Selecto Wall Filling and allow drying.',
          'Apply 2–3 coats of Selecto Wall Emulsion with recommended time intervals.',
        ],
      },
    ],
    application: [
      'For best results, apply 03 – 04 coats (Depends on surface porosity) of Selecto Wall Emulsion with recommended time intervals.',
      'Do not apply "Thick Coats" to avoid brush marks.',
    ],
    applicationCues: APPLICATION_CUES,
    safety: SAFETY,
    storage: [STORAGE_BELOW_40],
    footerNotes: [
      'Excellent adhesion',
      'Better hiding and coverage',
      'Smooth finish',
      'Ideal for interiors',
      'Water based and easy to use',
    ],
    unpublished: [],
  },
  {
    productId: 'synthetic-enamel',
    supplied: true,
    accent: '#1a3f86',
    kicker: 'Premium',
    headline: 'High gloss finish for interior and exterior wood and metal.',
    summary:
      'SELECTO PREMIUM SYNTHETIC ENAMEL is high Gloss Finish enamel is suitable for all interior and exterior surfaces of wood and metal. SELECTO Premium Synthetic Enamel is designed to be applied on Ferrous as well as Non-Ferrous substrate.',
    scope:
      'SELECTO PREMIUM SYNTHETIC ENAMEL is high Gloss Finish enamel is suitable for all interior and exterior surfaces of wood and metal. SELECTO Premium Synthetic Enamel is designed to be applied on Ferrous as well as Non-Ferrous substrate.',
    features: [
      { title: 'High gloss finish', detail: 'High gloss enamel for wood and metal.', icon: 'spark' },
      { title: 'Interior and exterior', detail: 'Suitable for interior and exterior surfaces.', icon: 'home' },
      { title: 'Wood and metal', detail: 'For wood and metal, ferrous and non-ferrous substrates.', icon: 'layers' },
      { title: 'Brush, roller, or spray', detail: 'Brush / Roller / Spray Gun.', icon: 'brush' },
    ],
    specs: [
      { label: 'Viscosity', value: '480–540 F4 Cup @ 25 °C' },
      { label: 'Specific gravity', value: '0.98–1.10 (Depending on colors)' },
      { label: 'Coverage', value: '14–17 m² / L / Coat (Depends on Surface Porosity)' },
      { label: 'Number of coats', value: '02–03 Coats Recommended' },
      { label: 'Application', value: 'Brush / Roller / Spray Gun' },
      {
        label: 'Drying time',
        value:
          'Surface Dry: 01–02 Hours (Depends on Environment Temperature). Hard Dry: 20–24 Hours (Depends on Environment Temperature)',
      },
      { label: 'Re-coating time', value: '12 Hours (Minimum)' },
      { label: 'Solvent / cleaner', value: 'Mineral Turpentine / White Spirit' },
    ],
    surfaceSections: [
      {
        title: 'New surface preparation',
        steps: [
          'Surface must be free from dust, dirt, grease, oil, heavy shoot, chalk, etc. Remove all Old, flaking, loose paint to avoid adhesion problem.',
          'Scuff with suitable emery paper, and dust off with brush.',
          'Apply one coat of SELECTO Red Oxide Primer/ SELECTO Wall Primer with brush or Roller; allow drying, then apply SELECTO Premium Synthetic Enamel with recommended number of coats.',
        ],
      },
      {
        title: 'Old surface preparation',
        steps: [
          'Wire-brush the surface to remove loose Paint.',
          'Scuff with suitable emery paper, and dust off with brush.',
          'Apply one coat of SELECTO Red Oxide Primer/ SELECTO Wall Primer with brush or Roller; allow drying, then apply SELECTO Premium Synthetic Enamel with recommended number of coats.',
        ],
      },
    ],
    application: [
      'Apply by Brush / Roller / Spray Gun.',
      'Apply 02–03 coats recommended. Re-coating time is 12 hours minimum.',
      'Surface dry: 01–02 hours. Hard dry: 20–24 hours. Both depend on environment temperature.',
      'Clean tools with Mineral Turpentine / White Spirit.',
    ],
    applicationCues: ['Brush / Roller / Spray Gun', '02–03 coats', 'Recoat after 12 hours', 'Mineral turpentine / white spirit'],
    tools: ['Brush', 'Roller', 'Spray gun', 'Mineral turpentine / white spirit'],
    safety: SAFETY,
    storage: [STORAGE_BELOW_40],
    footerNotes: ['High gloss finish', 'Wood and metal', 'Interior and exterior', 'Ferrous and non-ferrous'],
    unpublished: [],
  },
  {
    productId: 'red-oxide-primer',
    supplied: true,
    accent: '#8f1d32',
    kicker: 'Premium',
    headline: 'Red oxide primer for ferrous surfaces.',
    summary:
      'SELECTO PREMIUM RED OXIDE PRIMER is used in industries and homes to protect the ferrous surface from corrosion. Due to its excellent decorative as well as protective qualities, it also recommended to be used on a variety of Industrial Appliances and Machines. SELECTO Premium Red Oxide Primer is composed of a blend of specially designed Resin with non-corrosion pigment and inert extenders which impart it exclusive properties of corrosion resistance, adhesion and colorfastness coupled with mild chemical and good environment resistance.',
    scope:
      'SELECTO PREMIUM RED OXIDE PRIMER is used in industries and homes to protect the ferrous surface from corrosion. Due to its excellent decorative as well as protective qualities, it also recommended to be used on a variety of Industrial Appliances and Machines. SELECTO Premium Red Oxide Primer is composed of a blend of specially designed Resin with non-corrosion pigment and inert extenders which impart it exclusive properties of corrosion resistance, adhesion and colorfastness coupled with mild chemical and good environment resistance.',
    features: [
      { title: 'Corrosion resistance', detail: 'Protects ferrous surfaces from corrosion.', icon: 'shield' },
      { title: 'Industries and homes', detail: 'For industrial appliances and machines as well as homes.', icon: 'home' },
      { title: 'Adhesion and colorfastness', detail: 'Mild chemical resistance and good environment resistance.', icon: 'badge' },
      { title: 'Spray, brush, or roller', detail: 'Application method: Spray, Brush, Roller.', icon: 'brush' },
    ],
    specs: [
      { label: 'Specific gravity', value: '1.34–1.42' },
      { label: 'Pack viscosity', value: '20.0–26.0 Poise @ 25 °C' },
      { label: 'Application method', value: 'Spray, Brush, Roller' },
      { label: 'Solvent / cleaner', value: 'Turpentine Oil' },
      { label: 'Covering', value: '12–18 m² / Liter / Coat' },
      { label: 'Number of coats', value: '1–2 Coats (Recommended)' },
      {
        label: 'Drying time',
        value:
          'Surface Dry: 01–02 Hours (Depends on Environment Temperature). Hard Dry: 16–18 Hours (Depends on Environment Temperature)',
      },
      { label: 'Re-coating time', value: '16 Hours (Minimum)' },
      { label: 'Color', value: 'Red Oxide' },
    ],
    surfaceSections: [
      {
        title: 'New surface preparation',
        steps: [
          'Surface must be free from dust, dirt, oil, grease, rust and any loose, flaking matter.',
          'Ferrous metals to be treated with Phosphate Conversion Coating for best performance.',
          'Scuff with suitable emery paper, and dust off with brush.',
          'Apply one coat of Selecto Premium Red Oxide Primer with brush or Roller; allow drying, then apply Selecto Synthetic Enamel with recommended number of coats.',
        ],
      },
      {
        title: 'Old surface preparation',
        steps: [
          'Wire-brush the surface to remove loose Paint.',
          'Scuff with suitable emery paper, and dust off with brush.',
          'Apply one coat of Selecto Premium Red Oxide Primer with brush or Roller; allow drying, then apply Selecto Synthetic Enamel with recommended number of coats.',
        ],
      },
    ],
    application: [
      'Apply by Spray, Brush, or Roller.',
      '1–2 coats recommended. Re-coating time is 16 hours minimum.',
      'Surface dry: 01–02 hours. Hard dry: 16–18 hours. Both depend on environment temperature.',
      'Clean tools with Turpentine Oil.',
    ],
    applicationCues: ['Spray, brush, or roller', '1–2 coats', 'Recoat after 16 hours', 'Turpentine oil'],
    tools: ['Spray', 'Brush', 'Roller', 'Turpentine oil'],
    safety: [
      'Keep away from Heat and Spark Sources.',
      'Never breath the Dust, Mist, Gas, Vapors from the container.',
      'Use the paint in ventilation.',
    ],
    storage: [
      'Keep under shed, away from direct sunlight.',
      'Keep the containers closed in storage.',
      'Store below 30 °C for best performance.',
      'As long as container is firmly sealed and stored under recommended storage conditions.',
    ],
    footerNotes: ['Ferrous protection', 'Red oxide', 'Industries and homes', 'Before synthetic enamel'],
    unpublished: [],
  },
];

const suppliedById = new Map(suppliedSheets.map((sheet) => [sheet.productId, sheet]));

export function getTechnicalSheet(product: Product): TechnicalSheet {
  return suppliedById.get(product.id) ?? getCatalogSheet(product.id)!;
}

export function suppliedSheetIds(): string[] {
  return suppliedSheets.map((sheet) => sheet.productId);
}
