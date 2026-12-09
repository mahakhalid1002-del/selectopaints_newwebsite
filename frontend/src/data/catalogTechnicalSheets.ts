import type { SheetSection, SheetSpec, TechnicalSheet } from './technicalSheets';

const waterSafety = [
  'Recommended practice, not a Selecto safety data sheet: keep the room ventilated while the product is open.',
  'Recommended practice: avoid eye contact and prolonged skin contact. Wash with water. Seek medical advice if irritation continues.',
  'Recommended practice: do not swallow the product, and keep the pack closed and away from children.',
  'A product-specific safety data sheet was not supplied. Follow the pack label if it differs from this guidance.',
];

const solventSafety = [
  'Recommended practice for a solvent-borne product: ventilate well and keep the product away from flames, sparks, and cigarettes.',
  'Recommended practice: wear gloves and eye protection. Do not wash a solvent-borne film off the skin with a harsh solvent.',
  'Recommended practice: do not swallow the product. If it is swallowed, do not induce vomiting; get medical help.',
  'A product-specific safety data sheet, flash point, and exposure limit were not supplied.',
];

const storageGeneral = [
  'Reseal the pack after use and store it upright in a cool, dry place, away from direct sun.',
  'Keep the containers closed in storage.',
];

const SPECIFIC_GRAVITY = '1.34–1.42';
const DRYING_TIME =
  'Surface Dry: 01–02 Hours (Depends on Environment Temperature). Hard Dry: 16–18 Hours (Depends on Environment Temperature)';
const RECOAT_TIME = '16 Hours (Minimum)';

function technicalRows(fields: {
  packs: string;
  viscosity: string;
  application: string;
  solvent: string;
  covering: string;
  coats: string;
  color: string;
}): SheetSpec[] {
  return [
    packs(fields.packs),
    { label: 'Specific gravity', value: SPECIFIC_GRAVITY },
    { label: 'Pack viscosity', value: fields.viscosity },
    { label: 'Application method', value: fields.application },
    { label: 'Solvent / cleaner', value: fields.solvent },
    { label: 'Covering', value: fields.covering },
    { label: 'Number of coats', value: fields.coats },
    { label: 'Drying time', value: DRYING_TIME },
    { label: 'Re-coating time', value: RECOAT_TIME },
    { label: 'Color', value: fields.color },
  ];
}

function packs(list: string): SheetSpec {
  return { label: 'Pack sizes', value: list, kind: 'verified' };
}

function sheet(partial: TechnicalSheet): TechnicalSheet {
  return partial;
}

const interiorMasonry = (name: string): SheetSection[] => [
  {
    title: 'New masonry',
    steps: [
      `Let new plaster dry and cure before ${name} is applied. A wall that is still damp will not take a sound film.`,
      'Remove dust, laitance, grease, and loose material. Do not paint over powdery or chalky plaster.',
      'Fill cracks and holes with a filler meant for that wall, and let the filler dry before the next coat.',
    ],
  },
  {
    title: 'Previously painted masonry',
    steps: [
      'Scrape or wire-brush flaking paint. Sand glossy patches so the next coat can hold.',
      'Wash off grease, soot, and mould, and let the wall dry. Treat the cause of damp before decorating.',
      'Spot-prime bare areas so the finish does not sink in unevenly.',
    ],
  },
];

const woodMetal = (name: string): SheetSection[] => [
  {
    title: 'Wood',
    steps: [
      `The wood must be dry, sound, and free of oil, wax, and polish before ${name} is used.`,
      'Sand in the direction of the grain and dust off. Fill open holes with a stopper compatible with the coating.',
      'On resinous or previously varnished wood, sand back to a sound surface. Do not coat over a soft, lifting film.',
    ],
  },
  {
    title: 'Metal',
    steps: [
      'Remove loose rust, mill scale, and flaking coating. Oil and grease must come off before any primer or finish.',
      'Bare iron and steel should receive a metal primer from the Selecto range, such as Red Oxide Primer, before a decorative enamel, unless the pack says this product is itself the primer.',
      'Galvanised or non-ferrous metal needs the preparation named on the pack. That method was not supplied here.',
    ],
  },
];

export const catalogSheets: TechnicalSheet[] = [
  sheet({
    productId: 'interior-primer',
    supplied: false,
    accent: '#2f7a32',
    kicker: 'Premium',
    headline: 'Water-based acrylic primer for interior walls and ceilings.',
    summary:
      'Premium Interior Primer is the water-based first coat in the Selecto Premium range. The pack is labelled for walls and ceilings and states that the primer is 100% acrylic based, extra smooth, anti-fungal, and semi-washable. Use it to even the suction of interior masonry before a finish such as Wall Emulsion or Stain Guard. It is not a decorative topcoat.',
    features: [
      { title: 'Acrylic primer', detail: 'The pack states “100% Acrylic based”.', icon: 'droplets' },
      { title: 'Interior walls and ceilings', detail: 'Printed on the pack as the intended surface.', icon: 'home' },
      { title: 'Extra smooth', detail: 'Pack wording. It is the coat under the finish, not the finish itself.', icon: 'spark' },
      { title: 'Anti-fungal and semi-washable', detail: 'Claims printed on the pack. No test method was supplied.', icon: 'shield' },
    ],
    specs: technicalRows({
      packs: 'Drum 14.56 L, Gallon 3.64 L',
      viscosity: 'Stir until the primer is uniform before use.',
      application: 'Brush, Roller',
      solvent: 'Water',
      covering: 'Depends on surface porosity. A sound wall takes less than open plaster.',
      coats: '1–2 Coats (Recommended)',
      color: 'White',
    }),
    surfaceIntro: 'Recommended practice for an interior masonry primer. These steps are not a supplied Selecto method statement.',
    surfaceSections: interiorMasonry('this primer'),
    application: [
      'Stir until the colour and body are even. Do not shake a full drum so hard that it foams.',
      'Apply a thin coat by brush or roller. A thick coat does not replace poor preparation and is more likely to stay soft.',
      'Work to a wet edge on each wall. Keep the film even at internal corners and ceiling lines.',
      'Recoat or finish only after the primer is dry. The drying time is as set out in the technical table.',
    ],
    tools: ['Brush or roller suited to water-based acrylic', 'Clean water for wet tools', 'Filler and sandpaper for making good, used before the primer where the wall needs it'],
    safety: waterSafety,
    storage: storageGeneral,
    footerNotes: ['Interior walls and ceilings', 'Water-based acrylic', 'First coat, not the finish'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'pH', 'Drying time', 'Coverage', 'Number of coats'],
  }),
  sheet({
    productId: 'synthetic-varnish',
    supplied: false,
    accent: '#0e2f66',
    kicker: 'Premium',
    headline: 'Clear synthetic varnish that leaves the grain visible.',
    summary:
      'Premium Synthetic Varnish is the clear coat in the Wood Cover range. The pack is labelled synthetic clear varnish and shows a protective shield for wood and metal, with pack icons for water resistance, doors and windows, and flexibility. The catalogue describes a clear varnish that leaves the grain visible. It is a transparent finish, not a coloured wall paint.',
    features: [
      { title: 'Clear film', detail: 'The grain stays visible. The catalogue describes a clear coat.', icon: 'spark' },
      { title: 'Wood, doors, and windows', detail: 'Doors and windows are named on the pack icons.', icon: 'home' },
      { title: 'Water resistant', detail: 'Pack icon. No immersion test was supplied.', icon: 'droplets' },
      { title: 'Flexibility', detail: 'The pack icon says “good flexibility”. No measured elongation was supplied.', icon: 'layers' },
    ],
    specs: technicalRows({
      packs: 'Gallon 3 L, Quarter 0.75 L, Tinlet 0.25 L',
      viscosity: 'Stir gently until the varnish is even. Do not shake it into a foam.',
      application: 'Brush, Roller, Spray',
      solvent: 'Mineral Turpentine / White Spirit',
      covering: 'Depends on surface porosity. Bare timber takes more than a sealed face.',
      coats: '02–03 Coats (Recommended)',
      color: 'Clear',
    }),
    surfaceIntro: 'Recommended practice for a clear varnish on joinery.',
    surfaceSections: [
      {
        title: 'Bare timber',
        steps: [
          'Sand smooth and remove dust. Stain, if used, must be fully dry before varnish.',
          'The first coat on bare wood may be a sealer coat. Premium Wood Sealer is the sealer in this range; confirm on the pack before substituting it.',
          'Do not varnish damp, weathered, or grey timber until it has been sanded back to sound wood.',
        ],
      },
      {
        title: 'Existing varnish',
        steps: [
          'If the old varnish is sound, wash, sand to a matt surface, and dust off.',
          'If it is cracked or peeling, remove it. A clear coat will not hide a failed film.',
        ],
      },
    ],
    application: [
      'Apply a thin coat with the grain. Brush marks in a clear film stay visible.',
      'Allow the film to harden, then sand lightly and dust off before the next coat.',
      'Keep dust down while the film is wet. Do not varnish in a dusty, windy opening.',
    ],
    tools: ['Varnish brush', 'Fine abrasive between coats', 'Tack cloth or a dry brush for dust'],
    safety: solventSafety,
    storage: storageGeneral,
    footerNotes: ['Clear varnish', 'Wood and joinery', 'Grain remains visible'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'Drying time', 'Coverage', 'Number of coats', 'Thinner'],
  }),
  sheet({
    productId: 'aluminium-finish',
    supplied: false,
    accent: '#1a3f86',
    kicker: 'Premium',
    headline: 'Metallic aluminium finish for metal.',
    summary:
      'Premium Aluminium Finish is the metallic silver coat in the synthetic range. The catalogue describes an aluminium finish for metal surfaces. The pack carries the same lead-free mark as the other synthetic tins and is labelled as a premium finish. Metallic finishes settle, so the tin has to be stirred until the silver is even. It is a finish coat, not a rust-removing primer.',
    features: [
      { title: 'Metallic silver', detail: 'The catalogue describes a metallic silver coat.', icon: 'spark' },
      { title: 'Metal finish', detail: 'Intended for metal. Prime bare steel first.', icon: 'shield' },
      { title: 'Lead free', detail: 'Stated on the pack.', icon: 'badge' },
      { title: 'Stir before use', detail: 'Recommended practice: aluminium pigment settles. Stir back to an even silver before and during use.', icon: 'brush' },
    ],
    specs: technicalRows({
      packs: 'Gallon 3.64 L, Quarter 0.91 L, Tinlet 0.25 L',
      viscosity: 'Stir until the aluminium pigment is even, and stir again if the work pauses.',
      application: 'Brush, Roller, Spray',
      solvent: 'Mineral Turpentine / White Spirit',
      covering: 'Depends on surface porosity. Keep the film thin so the metallic coat does not sag.',
      coats: '1–2 Coats (Recommended)',
      color: 'Aluminium',
    }),
    surfaceIntro: 'Recommended practice. Aluminium finish does not replace rust removal or a metal primer.',
    surfaceSections: [
      {
        title: 'Metal',
        steps: [
          'Remove rust, scale, oil, and loose coating.',
          'Prime bare iron and steel with Red Oxide Primer and let that primer dry before this finish.',
          'Do not apply over a soft, oily, or bituminous coating.',
        ],
      },
    ],
    application: [
      'Stir from the bottom until the silver is even, and stir again if the job is interrupted.',
      'Apply thin coats. Overlapping a half-dry metallic film can leave a darker lap.',
      'Keep the tin sealed. A skin or settled cake is harder to bring back.',
    ],
    tools: ['Brush', 'Red Oxide Primer on bare steel', 'Approved thinner only if the pack names one'],
    safety: solventSafety,
    storage: storageGeneral,
    footerNotes: ['Metallic finish', 'For metal', 'Stir until even'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'Drying time', 'Coverage', 'Number of coats', 'Thinner'],
  }),
  sheet({
    productId: 'synthetic-undercoat',
    supplied: false,
    accent: '#1a3f86',
    kicker: 'Premium',
    headline: 'The synthetic undercoat beneath the enamel.',
    summary:
      'Premium Synthetic Under Coat is the intermediate coat in the wood and metal enamel system. The pack is labelled under coat primer for wood and metal and carries a lead-free mark. The catalogue describes the coat used beneath synthetic enamel. It levels the surface and gives the gloss something even to sit on. It is not the finishing enamel.',
    features: [
      { title: 'Under the gloss', detail: 'The catalogue places this coat beneath Synthetic Enamel.', icon: 'layers' },
      { title: 'Wood and metal', detail: 'Printed on the pack.', icon: 'home' },
      { title: 'Lead free', detail: 'Stated on the pack.', icon: 'badge' },
      { title: 'Sandable base', detail: 'Recommended practice: sand lightly when the film is hard, then dust off before enamel.', icon: 'brush' },
    ],
    specs: technicalRows({
      packs: 'Gallon 3.64 L, Quarter 0.91 L',
      viscosity: 'Stir until the undercoat is uniform before use.',
      application: 'Brush, Roller, Spray',
      solvent: 'Mineral Turpentine / White Spirit',
      covering: 'Depends on surface porosity. Enough film to hide the primer and leave a smooth face for the enamel.',
      coats: '1–2 Coats (Recommended)',
      color: 'White',
    }),
    surfaceIntro: 'Recommended practice. The undercoat follows a primer and comes before the enamel.',
    surfaceSections: woodMetal('the undercoat'),
    application: [
      'On bare steel, use Red Oxide Primer first and let it dry.',
      'Apply the undercoat thinly. Fill and sand wood before this coat, not after the gloss.',
      'When the film is hard, sand lightly, dust off, and apply Synthetic Enamel.',
    ],
    tools: ['Brush', 'Abrasive paper for denibbing', 'Red Oxide Primer and Synthetic Enamel in the same system'],
    safety: solventSafety,
    storage: storageGeneral,
    footerNotes: ['Undercoat', 'Wood and metal', 'Before the gloss enamel'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'Drying time', 'Coverage', 'Number of coats', 'Thinner'],
  }),
  sheet({
    productId: 'synthetic-metallic',
    supplied: false,
    accent: '#1a3f86',
    kicker: 'Premium',
    headline: 'High-gloss synthetic metallic for wood and metal.',
    summary:
      'Premium Synthetic Metallic & Toner is the metallic member of the synthetic enamel family. The pack is labelled high gloss, synthetic metallic, for wood and metal, and lead free. The catalogue also describes it as a metallic toner for tinting synthetic enamel. Use it as the finish shown on the pack, or as a toner only in the way the pack allows. No tint strength or mixing ratio was supplied.',
    features: [
      { title: 'High gloss metallic', detail: 'Printed on the pack.', icon: 'spark' },
      { title: 'Wood and metal', detail: 'Printed on the pack.', icon: 'layers' },
      { title: 'Lead free', detail: 'Stated on the pack.', icon: 'badge' },
      { title: 'Toner use', detail: 'The catalogue calls it a toner for synthetic enamel. The mixing ratio is as set out in the technical table.', icon: 'droplets' },
    ],
    specs: technicalRows({
      packs: 'Gallon 3.64 L, Quarter 0.91 L, Tinlet 0.25 L',
      viscosity: 'Stir until the metallic pigment is even before use or before tinting.',
      application: 'Brush, Roller, Spray',
      solvent: 'Mineral Turpentine / White Spirit',
      covering: 'Depends on surface porosity when used as a finish. As a toner, covering follows the enamel it colours.',
      coats: '1–2 Coats (Recommended)',
      color: 'As per shade selected',
    }),
    surfaceIntro: 'When this product is the finish, prepare wood and metal as for Synthetic Enamel.',
    surfaceSections: woodMetal('this metallic finish'),
    application: [
      'Stir until the metallic colour is even.',
      'As a finish, prime and undercoat first, then apply thin coats.',
      'As a toner, mix only the ratio Selecto confirms. Tint a small sample and let it dry before judging the colour.',
      'Do not use it to colour a water-based emulsion. It belongs with the synthetic system.',
    ],
    tools: ['Brush', 'A clean tin for any tinting trial', 'Synthetic Enamel only if a confirmed tint ratio is available'],
    safety: solventSafety,
    storage: storageGeneral,
    footerNotes: ['High gloss metallic', 'Wood and metal', 'Tint ratio not published'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'Drying time', 'Coverage', 'Number of coats', 'Tint ratio', 'Thinner'],
  }),
  sheet({
    productId: 'wall-sealer-primer',
    supplied: false,
    accent: '#1a3f86',
    kicker: 'Premium',
    headline: 'Synthetic wall sealer primer. Confirm the substrate on the pack.',
    summary:
      'The pack is labelled Premium synthetic Wall Sealer Primer, for wood and metal, and lead free. The catalogue describes a sealer primer for porous walls before the finish coat. Those two statements are not the same substrate. Follow the pack in front of you, and confirm with Selecto before using this tin on masonry. A sealer’s job is to stop the next coat sinking in; it is not the decorative finish.',
    features: [
      { title: 'Sealer primer', detail: 'Named as a sealer primer on both the pack and in the catalogue.', icon: 'layers' },
      { title: 'Synthetic', detail: 'The pack says synthetic, so do not treat it as a water-based acrylic primer.', icon: 'brush' },
      { title: 'Wood and metal on the pack', detail: 'That is the substrate printed on this tin.', icon: 'shield' },
      { title: 'Porous walls in the catalogue', detail: 'Confirm that use before applying it to plaster.', icon: 'home' },
    ],
    specs: technicalRows({
      packs: 'Drum 14.56 L, Gallon 3.64 L, Quarter 0.91 L',
      viscosity: 'Stir until the sealer is uniform before use.',
      application: 'Brush, Roller',
      solvent: 'Mineral Turpentine / White Spirit',
      covering: 'Depends on surface porosity. Porous walls take more sealer than a sound, painted face.',
      coats: '1–2 Coats (Recommended)',
      color: 'Clear',
    }),
    surfaceIntro: 'Recommended practice. Match the preparation to the substrate printed on the pack you are using.',
    surfaceSections: [
      {
        title: 'Wood and metal, as printed on the pack',
        steps: [
          'The surface must be dry, sound, and free of oil, wax, rust, and loose coating.',
          'Bare steel should be primed where the system calls for Red Oxide Primer. A sealer is not a rust remover.',
          'Dust off after sanding.',
        ],
      },
      {
        title: 'Masonry, only if Selecto confirms the catalogue use',
        steps: [
          'The wall must be dry and free of dust, laitance, and loose paint.',
          'Do not use this synthetic sealer as a substitute for the water-based Interior or Exterior Primer unless Selecto confirms that substitution.',
        ],
      },
    ],
    application: [
      'Stir, then apply a thin sealing coat. A flooded coat stays soft and can wrinkle the finish.',
      'Watch for suction. If the first coat sinks and leaves a dry, patchy look, a further thin coat may be needed after the first is dry.',
      'Apply the chosen finish only when the sealer is dry.',
    ],
    tools: ['Brush', 'The finish named for that substrate', 'Approved thinner only if the pack names one'],
    safety: solventSafety,
    storage: storageGeneral,
    footerNotes: ['Synthetic sealer primer', 'Check wood, metal, or wall use', 'Lead free on the pack'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'Drying time', 'Coverage', 'Number of coats', 'Thinner', 'Confirmed masonry use'],
  }),
  sheet({
    productId: 'wall-texture',
    supplied: false,
    accent: '#2f7a18',
    kicker: 'Premium',
    headline: 'Textured coating for interior walls and ceilings.',
    summary:
      'Premium Wall Texture is a textured interior coating. The pack is labelled for walls and ceilings and “for interior only”, and it lists anti-fungal, colour lock, smooth finish, extra coverage, and alkali blocker. The catalogue describes a textured coating for feature walls. The pattern comes from the way it is applied. It is not an exterior weatherproof coating, and the pack bars exterior use.',
    features: [
      { title: 'Interior only', detail: 'Printed on the pack. Do not use it on an outside wall.', icon: 'home' },
      { title: 'Textured finish', detail: 'The catalogue describes a textured coating for feature walls.', icon: 'layers' },
      { title: 'Alkali blocker', detail: 'Printed on the pack. No test result was supplied.', icon: 'shield' },
      { title: 'Anti-fungal and colour lock', detail: 'Printed on the pack. No test method was supplied.', icon: 'spark' },
    ],
    specs: technicalRows({
      packs: 'Drum 20 KG',
      viscosity: 'Heavy body. Stir before use so the texture stays even on the blade or roller.',
      application: 'Trowel, Texture roller',
      solvent: 'Water',
      covering: 'Depends on the thickness of the texture. A heavier pattern covers less area per kilogram.',
      coats: '1 Coat (Recommended)',
      color: 'As per shade selected',
    }),
    surfaceIntro: 'Recommended practice for an interior texture. Interior only, as printed.',
    surfaceSections: interiorMasonry('the texture'),
    application: [
      'Stir to an even body. Do not thin unless the pack allows it. Thinning collapses a texture.',
      'Apply with the roller, trowel, or other tool the pack names. The pattern must be completed while the area is still workable.',
      'Keep a wet edge. A join in a half-dry texture stays visible.',
      'Do not use this product outside.',
    ],
    tools: ['The texturing tool named on the pack', 'Masking for edges and joinery', 'Primer if the wall is powdery or highly porous, once the primer type is confirmed'],
    safety: waterSafety,
    storage: storageGeneral,
    footerNotes: ['Interior only', 'Textured feature walls', 'Sold as a 20 KG drum'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'pH', 'Drying time', 'Coverage', 'Number of coats', 'Cleaner'],
  }),
  sheet({
    productId: 'sheesha-putty',
    supplied: false,
    accent: '#6b2c91',
    kicker: 'Premium',
    headline: 'Fine interior putty for a level wall before paint.',
    summary:
      'Premium Sheesha Wall Putty is a fine interior filler. The pack is labelled for walls and ceilings and “for interior only”, and it lists anti-fungal, colour lock, smooth finish, extra coverage, and alkali blocker. The catalogue describes a fine putty for a level interior wall. It is the making-good coat under the paint, not the decorative finish, and it is not for exterior walls.',
    features: [
      { title: 'Interior only', detail: 'Printed on the pack.', icon: 'home' },
      { title: 'Fine levelling putty', detail: 'The catalogue describes a fine putty for a level wall.', icon: 'layers' },
      { title: 'Smooth finish', detail: 'Printed on the pack. Sand when the putty is dry, not while it is soft.', icon: 'spark' },
      { title: 'Alkali blocker and anti-fungal', detail: 'Printed on the pack. No test result was supplied.', icon: 'shield' },
    ],
    specs: technicalRows({
      packs: 'Drum 20 KG',
      viscosity: 'Paste. It should stay on the knife and not run off the blade.',
      application: 'Putty knife, Scraper',
      solvent: 'Water',
      covering: 'Depends on the depth of the hollows. A skim uses less than a deep fill.',
      coats: '1–2 Coats (Recommended)',
      color: 'White',
    }),
    surfaceIntro: 'Recommended practice for an interior putty. Not for outside walls.',
    surfaceSections: [
      {
        title: 'New interior plaster',
        steps: [
          'The plaster must be dry, sound, and free of dust and laitance.',
          'Knock off nibs and high spots before filling, so the putty is not being used to bury a ridge.',
          'Prime only if the wall is too powdery to hold putty, and only with a primer Selecto confirms for this putty.',
        ],
      },
      {
        title: 'Old interior walls',
        steps: [
          'Remove loose paint and powder. A putty skim over flaking paint will come off with it.',
          'Open cracks enough to take the putty, then fill them. Do not bridge a moving crack and expect it to stay shut.',
        ],
      },
    ],
    application: [
      'Apply with a scraper or trowel in thin layers. A thick lump shrinks and cracks.',
      'Let each layer dry, then sand smooth and dust off before paint.',
      'Finish with an interior system such as primer and emulsion. This putty is not the final colour.',
    ],
    tools: ['Scraper or trowel', 'Sandpaper', 'Dust brush'],
    safety: [
      ...waterSafety,
      'Recommended practice: sanding dust should not be breathed. Sand with ventilation and a dust mask.',
    ],
    storage: storageGeneral,
    footerNotes: ['Interior putty', 'Walls and ceilings', 'Not the finish colour'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'pH', 'Drying time', 'Coverage', 'Number of coats', 'Cleaner'],
  }),
  sheet({
    productId: 'exterior-primer',
    supplied: false,
    accent: '#1d4f9a',
    kicker: 'Premium',
    headline: 'Water-based acrylic primer for exterior walls.',
    summary:
      'Premium Exterior Primer is the water-based primer for outside masonry. The pack is labelled for exterior walls and ceilings and states that it is 100% acrylic based, extra smooth, anti-fungal, and semi-washable. The catalogue describes a water-based primer for exterior masonry. Use it as the first coat before an exterior finish such as Weather Proof. Do not use it as the weatherproof topcoat.',
    features: [
      { title: 'Exterior masonry', detail: 'The pack says exterior walls and ceilings. The catalogue says exterior masonry.', icon: 'home' },
      { title: 'Acrylic and water-based', detail: '“100% Acrylic based” is on the pack. The catalogue says water-based.', icon: 'droplets' },
      { title: 'Anti-fungal', detail: 'Printed on the pack. No test method was supplied.', icon: 'shield' },
      { title: 'First coat', detail: 'It prepares the wall. Weather Proof is the exterior finish in this range.', icon: 'brush' },
    ],
    specs: technicalRows({
      packs: 'Drum 16 L, Gallon 4 L',
      viscosity: 'Stir until the primer is uniform before use.',
      application: 'Brush, Roller',
      solvent: 'Water',
      covering: 'Depends on surface porosity. Rough exterior plaster uses more than a smooth wall.',
      coats: '1–2 Coats (Recommended)',
      color: 'White',
    }),
    surfaceIntro: 'Recommended practice for exterior masonry. Do not prime a wet wall or paint into rain.',
    surfaceSections: [
      {
        title: 'New exterior plaster',
        steps: [
          'Allow new exterior plaster to dry and cure. Trapped moisture pushes primer off.',
          'Remove dust, salts, and laitance. Do not prime over powder.',
          'Fill cracks with an exterior filler, such as Premium Exterior Filling, and let that filler dry first.',
        ],
      },
      {
        title: 'Old exterior paint',
        steps: [
          'Remove flaking coating back to a firm edge. Wash chalk and dirt off, then let the wall dry.',
          'Do not apply in rain, fog, or onto a wall that is too hot from direct sun.',
        ],
      },
    ],
    application: [
      'Stir, then brush or roll a thin even coat.',
      'Watch the weather. A shower on a wet primer spoils the film.',
      'Follow with the exterior finish only after the primer has dried.',
    ],
    tools: ['Exterior brush or roller', 'Water for wet tools', 'Exterior filler for cracks'],
    safety: waterSafety,
    storage: storageGeneral,
    footerNotes: ['Exterior primer', 'Water-based acrylic', 'Not the weatherproof finish'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'pH', 'Drying time', 'Coverage', 'Number of coats'],
  }),
  sheet({
    productId: 'exterior-filling',
    supplied: false,
    accent: '#0c7c88',
    kicker: 'Premium',
    headline: 'Filler for cracks and joints on exterior walls.',
    summary:
      'Premium Exterior Filling is the exterior making-good product. The pack is labelled exterior filling and carries sun-proof, rain-proof, and algae-and-fungus-resistant marks. The catalogue describes a filler for cracks and joints on exterior walls. It fills defects before the exterior primer and finish. It is not a decorative paint, and the sun-proof and rain-proof marks on the pack are not a measured weathering test in this sheet.',
    features: [
      { title: 'Exterior cracks and joints', detail: 'That is the use named in the catalogue.', icon: 'layers' },
      { title: 'Sun, rain, and algae marks', detail: 'Printed on the pack. No exposure test was supplied.', icon: 'sun' },
      { title: 'Making good', detail: 'Fill, let it dry, then prime and finish. Do not leave filler as the final face if a paint system is specified.', icon: 'brush' },
      { title: 'Sold by weight', detail: 'The catalogue packs are 20 KG and 5 KG.', icon: 'badge' },
    ],
    specs: technicalRows({
      packs: 'Drum 20 KG, Gallon 5 KG',
      viscosity: 'Paste. Knife it on so it stays in the joint and does not slump.',
      application: 'Filling knife, Scraper',
      solvent: 'Water',
      covering: 'Depends on the width and depth of the crack or joint.',
      coats: '1–2 Coats (Recommended)',
      color: 'White',
    }),
    surfaceIntro: 'Recommended practice for exterior filling. The wall must be dry enough to hold the filler.',
    surfaceSections: [
      {
        title: 'Cracks and joints',
        steps: [
          'Rake loose material out of the crack. A filler skimmed over dust will fall out.',
          'The edges should be sound. Cut back hollow render rather than bridging it.',
          'Damp the suction only if the pack says so. Do not soak the wall.',
        ],
      },
      {
        title: 'After filling',
        steps: [
          'Leave the filler proud enough to sand or scrape flush when it has dried, if the pack allows sanding.',
          'Prime with Exterior Primer and finish with an exterior coating such as Weather Proof once the filler is dry.',
        ],
      },
    ],
    application: [
      'Knife the filler into the crack and strike it off. Do not feather a thick edge onto a hot wall.',
      'Allow it to dry before the next layer or before primer.',
      'Do not use this exterior filler as the interior Sheesha putty, and do not use interior putty outside.',
    ],
    tools: ['Filling knife or scraper', 'Exterior primer and exterior finish after the filler is dry'],
    safety: [
      ...waterSafety,
      'Recommended practice: dust from sanding filler should not be breathed.',
    ],
    storage: storageGeneral,
    footerNotes: ['Exterior filler', 'Cracks and joints', 'Then primer and finish'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'pH', 'Drying time', 'Coverage', 'Number of coats', 'Cleaner'],
  }),
  sheet({
    productId: 'nc-thinner',
    supplied: false,
    accent: '#c4121a',
    kicker: 'Wood cover',
    headline: 'Nitrocellulose thinner for the wood lacquer and sealer.',
    summary:
      'Premium N.C. Thinner is a solvent, not a coating. The pack is labelled Wood Cover NC all-purpose thinner and shows superior flow, fast drying, and excellent finish as pack slogans. The catalogue describes it as the thinner for the wood lacquer and sealer. Use it only to thin those compatible Wood Cover products, at a ratio Selecto confirms. It does not form a protective coat on its own, and it has no coverage in square metres.',
    features: [
      { title: 'Thinner, not a paint', detail: 'It adjusts lacquer and sealer. It is not a finish.', icon: 'droplets' },
      { title: 'Wood Cover range', detail: 'The catalogue ties it to the wood lacquer and sealer.', icon: 'layers' },
      { title: 'Flow and drying slogans', detail: '“Superior flow” and “fast drying” are on the pack. No viscosity or drying minutes were supplied.', icon: 'wind' },
      { title: 'Solvent', detail: 'Keep it sealed. Treat it as flammable unless the pack says otherwise.', icon: 'shield' },
    ],
    specs: technicalRows({
      packs: 'Gallon 3.64 L, Quarter 0.91 L',
      viscosity: 'Thin solvent. Keep the tin closed between additions.',
      application: 'Added to Wood Cover lacquer and sealer. Not used as a finish coat.',
      solvent: 'This product is the solvent and cleaner for Wood Cover lacquer and sealer.',
      covering: 'Not a film. Covering belongs to the lacquer or sealer being thinned.',
      coats: 'Not applied as a coat. Coats belong to the lacquer or sealer.',
      color: 'Clear',
    }),
    surfaceIntro: 'There is no surface to prepare for the thinner itself. Prepare the wood for the sealer or lacquer it is thinning.',
    surfaceSections: [
      {
        title: 'Before thinning',
        steps: [
          'Confirm the lacquer or sealer in the tin is a Wood Cover product this thinner is meant for.',
          'Do not add this thinner to emulsion, acrylic primer, putty, or synthetic enamel.',
          'Stir the coating first, then add thinner slowly until it is workable.',
        ],
      },
    ],
    application: [
      'Work in ventilation, with no ignition source.',
      'Keep the cap on. An open tin loses solvent and fills the room.',
      'If a coating is over-thinned it will not build a film. Stop when it brushes or sprays as the pack describes, or when Selecto confirms the ratio.',
    ],
    tools: ['A clean measure', 'The Wood Cover sealer or lacquer being thinned', 'A sealed metal tin for leftovers'],
    safety: [
      'Recommended practice: this is a volatile solvent. Ventilate, and keep flames, sparks, and cigarettes away.',
      'Recommended practice: do not use it to wash hands. Wear gloves.',
      'Recommended practice: do not swallow, inhale deliberately, or pour it into a drain.',
      'No safety data sheet, exposure limit, or flash point was supplied.',
    ],
    storage: [
      'Store the tin tightly closed, upright, cool, and away from the sun and any ignition source.',
      'Keep the container closed in storage.',
    ],
    footerNotes: ['NC thinner', 'Wood lacquer and sealer', 'Not a finish coat'],
    unpublished: ['Thinning ratio', 'Flash point', 'Evaporation rate'],
  }),
  sheet({
    productId: 'wood-gloss-lacquer',
    supplied: false,
    accent: '#5c3317',
    kicker: 'Wood cover',
    headline: 'Clear gloss lacquer for wood.',
    summary:
      'Premium Wood Gloss Lacquer is the clear gloss in the Wood Cover range. The pack is labelled clear gloss lacquer and shows quick drying, water resistance, doors and windows, and flexibility. The catalogue describes a gloss lacquer for wooden surfaces. It is a transparent wood finish. Premium N.C. Thinner is the thinner the catalogue names for this range; the ratio is not published. Premium Wood Sealer is the sanding sealer that goes on first.',
    features: [
      { title: 'Clear gloss', detail: 'Printed on the pack. The grain remains visible.', icon: 'spark' },
      { title: 'Doors and windows', detail: 'Named on the pack icons, together with wood and metal on the shield.', icon: 'home' },
      { title: 'Water resistant', detail: 'Pack icon. No test was supplied.', icon: 'droplets' },
      { title: 'Quick drying', detail: 'Pack icon. No drying time in minutes was supplied.', icon: 'clock' },
    ],
    specs: technicalRows({
      packs: 'Gallon 3.64 L, Quarter 0.91 L',
      viscosity: 'Stir, then thin with Premium N.C. Thinner until the lacquer flows for brush or spray.',
      application: 'Brush, Spray',
      solvent: 'Premium N.C. Thinner',
      covering: 'Depends on surface porosity. Open grain and the first coat use more than later coats.',
      coats: '02–03 Coats (Recommended)',
      color: 'Clear',
    }),
    surfaceIntro: 'Recommended practice for a clear gloss on wood. The sealer in this range is Premium Wood Sealer.',
    surfaceSections: [
      {
        title: 'Bare wood',
        steps: [
          'Sand smooth, dust off, and keep the timber dry.',
          'Apply Wood Sealer first if that is the system on the pack, then sand the sealer when it is hard.',
          'Do not lacquer over wax, silicone polish, or a soft varnish.',
        ],
      },
      {
        title: 'Between gloss coats',
        steps: [
          'Denib with a fine abrasive only after the film is hard, then dust off.',
          'Keep the next coat thin. A heavy gloss coat runs and stays soft.',
        ],
      },
    ],
    application: [
      'Thin only with the named N.C. Thinner, and only as far as the pack or Selecto allows.',
      'Apply thin coats in a dust-free place.',
      'Build the gloss gradually. Do not try to finish bare wood in one thick coat.',
    ],
    tools: ['Lacquer brush or the spray setup the pack allows', 'Premium Wood Sealer', 'Premium N.C. Thinner'],
    safety: solventSafety,
    storage: storageGeneral,
    footerNotes: ['Clear gloss lacquer', 'Wood Cover', 'Sealer first'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'Drying time', 'Coverage', 'Number of coats', 'Thinning ratio'],
  }),
  sheet({
    productId: 'wood-matt-lacquer',
    supplied: false,
    accent: '#5c3317',
    kicker: 'Wood cover',
    headline: 'Clear matt lacquer for wood.',
    summary:
      'Premium Wood Matt Lacquer is the low-sheen clear finish in the Wood Cover range. The pack is labelled matt lacquer and shows the same quick-drying, water-resistant, doors-and-windows, and flexibility icons as the gloss. The catalogue describes a matt lacquer for wooden surfaces. The film is clear and matt, so the grain shows without a high shine. Use Wood Sealer underneath and N.C. Thinner only at a confirmed ratio.',
    features: [
      { title: 'Clear matt', detail: 'Printed on the pack. It is not a high-gloss lacquer.', icon: 'spark' },
      { title: 'Wood joinery', detail: 'Doors and windows are on the pack icons.', icon: 'home' },
      { title: 'Water resistant', detail: 'Pack icon. No test was supplied.', icon: 'droplets' },
      { title: 'Same Wood Cover system', detail: 'Sealer underneath, N.C. Thinner only if confirmed.', icon: 'layers' },
    ],
    specs: technicalRows({
      packs: 'Gallon 3.64 L, Quarter 0.91 L',
      viscosity: 'Stir the matting agent up from the bottom so the sheen stays even.',
      application: 'Brush, Spray',
      solvent: 'Premium N.C. Thinner',
      covering: 'Depends on surface porosity. Thin coats. Extra heavy coats can make a matt film look shinier.',
      coats: '02–03 Coats (Recommended)',
      color: 'Clear',
    }),
    surfaceIntro: 'Recommended practice. Stir this lacquer more carefully than the gloss, because the matt ingredient settles.',
    surfaceSections: [
      {
        title: 'Bare wood',
        steps: [
          'Sand, dust, and seal with Wood Sealer when that is the specified first coat.',
          'Sand the sealer smooth before the matt lacquer.',
        ],
      },
      {
        title: 'Sheen',
        steps: [
          'Stir before every coat. An unstirred tin gives a patchy sheen.',
          'Do not polish a matt film if a low sheen is what was wanted.',
        ],
      },
    ],
    application: [
      'Stir from the bottom until the matt look is even in the tin.',
      'Apply thin coats. Heavy coats cloud and run.',
      'Stop when the wood is evenly matt. More coats are not always better with a matt lacquer.',
    ],
    tools: ['Lacquer brush', 'Wood Sealer', 'N.C. Thinner only at a confirmed ratio'],
    safety: solventSafety,
    storage: [
      ...storageGeneral,
      'Recommended practice: stir before the next use. Matt ingredient settles in storage.',
    ],
    footerNotes: ['Clear matt lacquer', 'Stir for an even sheen', 'Wood Cover'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'Drying time', 'Coverage', 'Number of coats', 'Thinning ratio'],
  }),
  sheet({
    productId: 'wood-sealer',
    supplied: false,
    accent: '#5c3317',
    kicker: 'Wood cover',
    headline: 'Sanding sealer for wood, before the lacquer.',
    summary:
      'Premium Wood Sealer is the first coat in the Wood Cover lacquer system. The pack is labelled sanding sealer and shows quick drying, water resistance, doors and windows, and flexibility. The catalogue describes a sealer for wood before the lacquer. It closes the grain so the gloss or matt lacquer does not sink in unevenly. It is not the final lacquer.',
    features: [
      { title: 'Sanding sealer', detail: 'That name is printed on the pack. It is meant to be sanded before the lacquer.', icon: 'layers' },
      { title: 'Before the lacquer', detail: 'The catalogue places it before the wood lacquer.', icon: 'brush' },
      { title: 'Wood', detail: 'The pack shield says wood and metal. The catalogue use is wood.', icon: 'home' },
      { title: 'Quick drying', detail: 'Pack icon. Sand only when the film is hard enough not to clog the paper.', icon: 'clock' },
    ],
    specs: technicalRows({
      packs: 'Gallon 3.64 L, Quarter 0.91 L',
      viscosity: 'Stir, then thin with Premium N.C. Thinner until it wets the grain.',
      application: 'Brush, Spray',
      solvent: 'Premium N.C. Thinner',
      covering: 'Depends on surface porosity. Open-grained timber uses more sealer.',
      coats: '1–2 Coats (Recommended)',
      color: 'Clear',
    }),
    surfaceIntro: 'Recommended practice. The sealer is sanded. The lacquer is the finish.',
    surfaceSections: [
      {
        title: 'Before sealing',
        steps: [
          'Sand the wood smooth and remove all dust. Sealer locks dust into the film.',
          'The timber must be dry. Stain, if any, must be dry first.',
          'Do not seal over wax or silicone.',
        ],
      },
      {
        title: 'After sealing',
        steps: [
          'Sand the sealer level when it is hard. Do not sand through to bare wood except to level a nib, and touch that spot in again.',
          'Dust off, then apply Wood Gloss Lacquer or Wood Matt Lacquer.',
        ],
      },
    ],
    application: [
      'Apply a thin sealing coat. A thick sealer is difficult to sand and can stay soft.',
      'Sand and dust off before the lacquer.',
      'Do not leave sanding dust on the surface. It shows under a clear finish.',
    ],
    tools: ['Brush', 'Abrasive paper', 'Wood Gloss or Wood Matt Lacquer as the finish', 'N.C. Thinner only at a confirmed ratio'],
    safety: solventSafety,
    storage: storageGeneral,
    footerNotes: ['Sanding sealer', 'Before the lacquer', 'Wood Cover'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'Drying time', 'Coverage', 'Number of coats', 'Thinning ratio'],
  }),
  sheet({
    productId: 'gold-weather-emulsion',
    supplied: false,
    accent: '#6e5312',
    kicker: 'Gold',
    headline: 'Gold series weather emulsion for exterior and interior walls.',
    summary:
      'Gold Weather Emulsion is the Gold series emulsion for weather. The pack is a white drum with a gold series band and a blue stripe, labelled for exterior and interior, and it lists anti-fungal, colour lock, smooth finish, extra coverage, and alkali blocker. The catalogue describes a Gold series emulsion for exterior walls. Use it as a wall finish. It is not the Premium Weather Proof sheet, and that sheet’s measured figures must not be copied onto this product.',
    features: [
      { title: 'Exterior and interior on the pack', detail: 'The pack says both. The catalogue emphasises exterior walls.', icon: 'home' },
      { title: 'Colour lock and smooth finish', detail: 'Printed on the pack. No measured gloss or fade test was supplied.', icon: 'lock' },
      { title: 'Anti-fungal and alkali blocker', detail: 'Printed on the pack. No test result was supplied.', icon: 'shield' },
      { title: 'Gold series finish', detail: 'A decorative emulsion, not a primer or a filler.', icon: 'spark' },
    ],
    specs: technicalRows({
      packs: 'Drum 16 L, Gallon 4 L, Quarter 1 L',
      viscosity: 'Stir until the colour and body are even before use.',
      application: 'Brush, Roller',
      solvent: 'Water',
      covering: 'Depends on surface porosity and the shade. A new exterior wall uses more than a sealed one.',
      coats: '02–03 Coats (Recommended)',
      color: 'As per shade selected',
    }),
    surfaceIntro: 'Recommended practice for a masonry emulsion. Do not paint a damp wall or into rain.',
    surfaceSections: [
      {
        title: 'Exterior',
        steps: [
          'The wall must be dry, sound, and free of chalk, dust, and loose coating.',
          'Prime new or powdery masonry with a primer Selecto confirms for this emulsion.',
          'Do not apply in rain or onto a sun-baked surface.',
        ],
      },
      {
        title: 'Interior, as the pack allows',
        steps: [
          'The pack says exterior and interior. Interior walls still need to be dry, clean, and made good.',
          'Fill and sand before the finish so the colour does not telegraph the cracks.',
        ],
      },
    ],
    application: [
      'Stir. Check the colour against the sample before a whole elevation is painted.',
      'Apply even coats by brush or roller, keeping a wet edge.',
      'Stop for the day on a corner or a feature, not in the middle of a wall.',
    ],
    tools: ['Brush or roller', 'A confirmed primer on new masonry', 'Filler for cracks before painting'],
    safety: waterSafety,
    storage: storageGeneral,
    footerNotes: ['Gold series', 'Weather emulsion', 'Do not copy Premium Weather Proof figures'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'pH', 'Drying time', 'Coverage', 'Number of coats', 'Cleaner'],
  }),
  sheet({
    productId: 'gold-silk-touch',
    supplied: false,
    accent: '#6b2d91',
    kicker: 'Gold',
    headline: 'Gold series interior emulsion with a smooth sheen.',
    summary:
      'Gold Silk Touch Emulsion is the interior sheen emulsion in the Gold series. The pack is labelled for interior walls and ceilings and lists anti-fungal, colour lock, smooth finish, extra coverage, and alkali blocker. The purple band on the white drum is the pack accent. The catalogue describes a smooth sheen for interior walls. It is an interior finish, not an exterior weather coating and not Stain Guard.',
    features: [
      { title: 'Interior walls and ceilings', detail: 'Printed on the pack.', icon: 'home' },
      { title: 'Smooth sheen', detail: 'The catalogue describes a smooth sheen. No gloss unit was supplied.', icon: 'spark' },
      { title: 'Colour lock', detail: 'Printed on the pack. No fade test was supplied.', icon: 'lock' },
      { title: 'Anti-fungal and alkali blocker', detail: 'Printed on the pack. No test result was supplied.', icon: 'shield' },
    ],
    specs: technicalRows({
      packs: 'Drum 14.56 L, Gallon 3.64 L, Quarter 0.91 L',
      viscosity: 'Stir until the colour and body are even before use.',
      application: 'Brush, Roller',
      solvent: 'Water',
      covering: 'Depends on surface porosity and the shade.',
      coats: '02–03 Coats (Recommended)',
      color: 'As per shade selected',
    }),
    surfaceIntro: 'Recommended practice for an interior sheen emulsion.',
    surfaceSections: interiorMasonry('this emulsion'),
    application: [
      'Stir and box tins of the same colour together if more than one tin is opened, so the sheen and colour match.',
      'Apply by brush or roller in even coats. A sheen shows roller marks and misses more than a flat paint.',
      'Do not use it as the exterior weather coating.',
    ],
    tools: ['Brush or a roller with a nap suited to smooth walls', 'Interior primer on new or patched plaster', 'Filler or putty to level the wall first'],
    safety: waterSafety,
    storage: storageGeneral,
    footerNotes: ['Interior sheen', 'Gold series', 'Walls and ceilings'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'pH', 'Drying time', 'Coverage', 'Number of coats', 'Cleaner'],
  }),
  sheet({
    productId: 'gold-wall-primer',
    supplied: false,
    accent: '#0f4a52',
    kicker: 'Gold',
    headline: 'Gold series water-based primer for interior walls and ceilings.',
    summary:
      'Gold Wall Primer is the water-based primer in the Gold series. The pack is labelled water-based primer for interior walls and ceilings, and it lists anti-fungal, colour lock, smooth finish, extra coverage, and alkali blocker. The drum is white with a dark teal ground and a gold series band. Use it as the first coat under a Gold series interior finish such as Silk Touch. It is not the finish.',
    features: [
      { title: 'Water-based primer', detail: 'The pack name says water-based primer.', icon: 'droplets' },
      { title: 'Interior walls and ceilings', detail: 'Printed on the pack.', icon: 'home' },
      { title: 'Alkali blocker', detail: 'Printed on the pack. No test result was supplied.', icon: 'shield' },
      { title: 'Under the Gold finish', detail: 'It prepares the wall for the Gold series emulsion.', icon: 'brush' },
    ],
    specs: technicalRows({
      packs: 'Drum 14.56 L, Gallon 3.64 L',
      viscosity: 'Stir until the primer is uniform before use.',
      application: 'Brush, Roller',
      solvent: 'Water',
      covering: 'Depends on surface porosity. One even coat on sound masonry; a second where the wall still looks open.',
      coats: '1–2 Coats (Recommended)',
      color: 'White',
    }),
    surfaceIntro: 'Recommended practice for an interior water-based primer.',
    surfaceSections: interiorMasonry('this primer'),
    application: [
      'Stir, then apply a thin even coat by brush or roller.',
      'Do not use a thick primer coat to hide a poor wall.',
      'Follow with the Gold series interior finish after the primer has dried.',
    ],
    tools: ['Brush or roller', 'Water for wet tools', 'Interior filler before the primer where the wall needs making good'],
    safety: waterSafety,
    storage: storageGeneral,
    footerNotes: ['Gold series primer', 'Water-based', 'Interior walls and ceilings'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'pH', 'Drying time', 'Coverage', 'Number of coats'],
  }),
  sheet({
    productId: 'gold-interior-filler',
    supplied: false,
    accent: '#8c1e2b',
    kicker: 'Gold',
    headline: 'Gold series filler for interior walls and ceilings.',
    summary:
      'Gold Interior Wall Filler is the making-good product in the Gold series. The pack is a white drum with a burgundy band and gold series lettering, labelled for interior walls and ceilings, and it lists anti-fungal, colour lock, smooth finish, extra coverage, and alkali blocker. The catalogue describes a filler for cracks and uneven interior walls. Fill, let it dry, then prime and paint. It is not an exterior filler and not the finish colour.',
    features: [
      { title: 'Interior filler', detail: 'The pack says interior walls and ceilings.', icon: 'home' },
      { title: 'Cracks and uneven walls', detail: 'That is the catalogue use.', icon: 'layers' },
      { title: 'Smooth finish', detail: 'Printed on the pack. Sand when dry.', icon: 'spark' },
      { title: 'Alkali blocker and anti-fungal', detail: 'Printed on the pack. No test result was supplied.', icon: 'shield' },
    ],
    specs: technicalRows({
      packs: 'Drum 20 KG, Gallon 5 KG',
      viscosity: 'Paste. It should stay on the knife.',
      application: 'Filling knife, Scraper',
      solvent: 'Water',
      covering: 'Depends on the depth of the crack or hollow.',
      coats: '1–2 Coats (Recommended)',
      color: 'White',
    }),
    surfaceIntro: 'Recommended practice for an interior filler.',
    surfaceSections: [
      {
        title: 'Interior walls',
        steps: [
          'Remove loose material and dust. The wall must be dry.',
          'Open fine cracks so the filler can enter, then fill them.',
          'Do not use this interior filler on an outside wall.',
        ],
      },
    ],
    application: [
      'Knife the filler on in thin layers and strike it flush.',
      'Sand smooth when dry and dust off before primer or emulsion.',
      'Prime if the filled patches would otherwise flash through the finish.',
    ],
    tools: ['Filling knife', 'Sandpaper', 'Gold Wall Primer and a Gold series emulsion after the filler is dry'],
    safety: [
      ...waterSafety,
      'Recommended practice: do not breathe sanding dust.',
    ],
    storage: storageGeneral,
    footerNotes: ['Interior filler', 'Gold series', 'Then primer and emulsion'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'pH', 'Drying time', 'Coverage', 'Number of coats', 'Cleaner'],
  }),
  sheet({
    productId: 'gold-acrylic-primer',
    supplied: false,
    accent: '#1570b8',
    kicker: 'Gold',
    headline: 'Gold series acrylic primer for exterior and interior walls.',
    summary:
      'Gold Acrylic Primer is the acrylic primer in the Gold series for both sides of the wall. The pack is labelled acrylic primer for exterior and interior, and it lists anti-fungal, colour lock, smooth finish, extra coverage, and alkali blocker. The catalogue describes an acrylic primer for exterior and interior walls. Clean wet tools with water. It is the priming coat, not the weather finish and not the interior sheen.',
    features: [
      { title: 'Exterior and interior', detail: 'Printed on the pack and repeated in the catalogue.', icon: 'home' },
      { title: 'Acrylic primer', detail: 'Named on the pack. Clean wet tools with water.', icon: 'droplets' },
      { title: 'Alkali blocker', detail: 'Printed on the pack. No test result was supplied.', icon: 'shield' },
      { title: 'First coat', detail: 'Follow with the Gold series finish chosen for that wall.', icon: 'brush' },
    ],
    specs: technicalRows({
      packs: 'Drum 6 L, Gallon 4 L',
      viscosity: 'Stir until the primer is uniform before use.',
      application: 'Brush, Roller',
      solvent: 'Water',
      covering: 'Depends on surface porosity. Rough or new masonry uses more than a smooth wall.',
      coats: '1–2 Coats (Recommended)',
      color: 'White',
    }),
    surfaceIntro: 'Recommended practice. Exterior and interior both need a dry, sound surface, and exterior work also needs a dry forecast.',
    surfaceSections: [
      {
        title: 'Interior',
        steps: [
          'Dry, clean masonry. Remove powder and loose paint.',
          'Fill cracks and let the filler dry before this primer.',
        ],
      },
      {
        title: 'Exterior',
        steps: [
          'Dry, sound render or masonry. Do not prime in rain or full hot sun.',
          'Use an exterior filler for cracks, then this primer, then an exterior finish.',
        ],
      },
    ],
    application: [
      'Stir and apply a thin coat by brush or roller.',
      'On the outside, stop if rain is coming.',
      'Apply the matching Gold series finish only after the primer is dry.',
    ],
    tools: ['Brush or roller', 'The cleaner named on the pack', 'Filler suited to interior or exterior, used first'],
    safety: waterSafety,
    storage: storageGeneral,
    footerNotes: ['Acrylic primer', 'Exterior and interior', 'Gold series'],
    unpublished: ['Pack viscosity', 'Specific gravity', 'pH', 'Drying time', 'Coverage', 'Number of coats', 'Cleaner'],
  }),
];

const catalogById = new Map(catalogSheets.map((item) => [item.productId, item]));

export function getCatalogSheet(productId: string): TechnicalSheet | undefined {
  return catalogById.get(productId);
}
