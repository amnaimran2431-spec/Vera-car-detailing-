import heroStudioImg from '../assets/images/hero_luxury_studio_1796659546144.jpg';
import aboutWorkshopImg from '../assets/images/about_detailing_workshop_1796659547030.jpg';
import ceramicBeadingImg from '../assets/images/service_ceramic_coating_1796659548118.jpg';
import interiorLuxuryImg from '../assets/images/service_interior_luxury_1796659548064.jpg';
import paintCorrectionImg from '../assets/images/service_paint_correction_1796659548974.jpg';
import mirrorFinishImg from '../assets/images/transformation_mirror_finish_1796659548626.jpg';

export const STUDIO_INFO = {
  brandName: 'Vera Detailing Studio',
  phoneDisplay: '0323 7888979418',
  phoneHref: 'tel:03237888979418',
  whatsappDigits: '923237888979418',
  address: 'Main Road, near Gourmet Bakers, Samanabad Town, Lahore, 54000, Pakistan',
  shortLocation: 'Samanabad Town, Lahore',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Main+Road+near+Gourmet+Bakers+Samanabad+Town+Lahore+54000+Pakistan',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Gourmet%20Bakers%20Samanabad%20Town%20Lahore%2054000%20Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const STUDIO_IMAGES = {
  heroStudio: heroStudioImg,
  aboutWorkshop: aboutWorkshopImg,
  ceramicBeading: ceramicBeadingImg,
  interiorLuxury: interiorLuxuryImg,
  paintCorrection: paintCorrectionImg,
  mirrorFinish: mirrorFinishImg,
} as const;

export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  category: 'Exterior' | 'Protection' | 'Interior';
  shortDescription: string;
  fullDescription: string;
  image: string;
  imagePosition?: string;
  defaultPrice: string;
  deliverables: string[];
  featured?: boolean;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'exterior-car-detailing',
    index: '01',
    name: 'Exterior Car Detailing',
    category: 'Exterior',
    shortDescription:
      'Multi-stage decontamination, pH-neutral snow foam wash, iron fallout removal, and deep gloss sealant for showroom brilliance.',
    fullDescription:
      'Our signature Exterior Car Detailing resets every surface of your vehicle. We remove bonded road tar, industrial fallout, and mineral deposits before nourishing exterior trims, wheels, brake calipers, and clearcoat.',
    image: STUDIO_IMAGES.heroStudio,
    imagePosition: 'object-center',
    defaultPrice: 'Upon Inspection',
    featured: true,
    deliverables: [
      'Two-bucket pH-neutral snow foam & purified rinse',
      'Chemical iron & tar decontamination + fine clay bar treatment',
      'Deep barrel wheel, caliper, and wheel-arch cleansing',
      'Hydrophobic SiO2 paint sealant & satin tire conditioning',
    ],
  },
  {
    id: 'interior-deep-cleaning',
    index: '02',
    name: 'Interior Deep Cleaning',
    category: 'Interior',
    shortDescription:
      'Precision steam sanitization, fabric extraction, leather pore cleansing, and matte-factory finish across every cabin surface.',
    fullDescription:
      'Designed to restore hygienic clarity and tactile refinement inside your cabin. Every vent, stitch, Alcantara bolster, and console seam is agitated with horsehair brushes and conditioned with zero-grease OEM-grade protectants.',
    image: STUDIO_IMAGES.interiorLuxury,
    imagePosition: 'object-center',
    defaultPrice: 'Upon Inspection',
    deliverables: [
      'High-temp dry steam sanitization of vents, switches & crevices',
      'Hot-water extraction for carpets, floor mats & upholstery',
      'pH-balanced leather deep clean with matte conditioning',
      'Anti-static UV protection for dashboard & door trims',
    ],
  },
  {
    id: 'ceramic-coating',
    index: '03',
    name: 'Ceramic Coating',
    category: 'Protection',
    shortDescription:
      'High-solids SiO2 nano-ceramic armor engineered for extreme gloss depth, hydrophobic self-cleaning, and Lahore UV defense.',
    fullDescription:
      'Forming a semi-permanent covalent bond with your clearcoat, our Ceramic Coating delivers relentless water beading, chemical resistance against bird droppings and acid rain, and effortless maintenance washes.',
    image: STUDIO_IMAGES.ceramicBeading,
    imagePosition: 'object-center',
    defaultPrice: 'Upon Inspection',
    featured: true,
    deliverables: [
      'Paint thickness measurement & single-stage gloss prep',
      'Panel wipe oil-strip for pure molecular bonding',
      'Multi-layer 9H nano-ceramic application on paintwork & trim',
      'Infrared curing inspection & aftercare wash guidance',
    ],
  },
  {
    id: 'paint-protection',
    index: '04',
    name: 'Paint Protection',
    category: 'Protection',
    shortDescription:
      'Self-healing optically clear barrier shielding vulnerable impact zones from stone chips, highway debris, and harsh abrasion.',
    fullDescription:
      'Built for daily drivers and collector exotics navigating Lahore roads. Our paint protection solutions absorb rock impacts and light surface marring while preserving factory metallic depth with invisible wrapped edges.',
    image: STUDIO_IMAGES.mirrorFinish,
    imagePosition: 'object-[35%_45%]',
    defaultPrice: 'Upon Inspection',
    deliverables: [
      'Front bumper, hood, fenders & mirror cap precision coverage',
      'Heat-activated self-healing topcoat technology',
      'Stain, yellowing, and UV oxidation barrier',
      'Seamless tucked edges for an undetectable finish',
    ],
  },
  {
    id: 'paint-correction',
    index: '05',
    name: 'Paint Correction',
    category: 'Exterior',
    shortDescription:
      'Calibrated multi-stage machine compounding and jewel polishing to eliminate swirls, holograms, and oxidation.',
    fullDescription:
      'Under color-matched swirl-finder illumination, we measure clearcoat micron levels and execute tailored rotary and dual-action passes to safely level clearcoat defects and unlock liquid mirror clarity.',
    image: STUDIO_IMAGES.paintCorrection,
    imagePosition: 'object-center',
    defaultPrice: 'Upon Inspection',
    deliverables: [
      'Full panel inspection under multi-kelvin LED lighting',
      'Heavy cut compounding to remove deep swirl marks & RIDS',
      'Fine jeweling polish pass for zero-hologram optical depth',
      'Isopropyl panel inspection verifying true defect removal',
    ],
  },
  {
    id: 'car-polishing',
    index: '06',
    name: 'Car Polishing',
    category: 'Exterior',
    shortDescription:
      'Refined single-stage gloss enhancement designed to revive dulled clearcoat, boost depth, and restore metallic sparkle.',
    fullDescription:
      'Ideal for newer vehicles or well-maintained finishes needing an immediate boost in brilliance. Our Car Polishing refines light wash marring and leaves an ultra-slick, wax- or sealant-ready surface.',
    image: STUDIO_IMAGES.aboutWorkshop,
    imagePosition: 'object-[22%_45%]',
    defaultPrice: 'Upon Inspection',
    deliverables: [
      'Decontamination wash & paint surface claying',
      'Single-stage finishing polish with micro-abrasive pads',
      'Trim masking & rubber seal protection during machine work',
      'High-gloss carnauba or synthetic polymer topcoat',
    ],
  },
  {
    id: 'interior-restoration',
    index: '07',
    name: 'Interior Restoration',
    category: 'Interior',
    shortDescription:
      'Bespoke rejuvenation for worn leather bolsters, faded trim, stubborn odor neutralization, and neglected cabin materials.',
    fullDescription:
      'When standard cleaning is not enough, our Interior Restoration revives fatigued cabins. We gently rehydrate parched hides, neutralize lingering odors at the molecular level, and restore satin factory textures.',
    image: STUDIO_IMAGES.interiorLuxury,
    imagePosition: 'object-[80%_65%]',
    defaultPrice: 'Upon Inspection',
    deliverables: [
      'Deep pore leather rehydration & bolster texture revival',
      'Headliner, Alcantara & suede safe spot-restoration',
      'Ozone & botanical cabin odor elimination treatment',
      'Piano-black console & interior trim micro-polishing',
    ],
  },
  {
    id: 'premium-car-wash',
    index: '08',
    name: 'Premium Car Wash',
    category: 'Exterior',
    shortDescription:
      'Scratch-free studio maintenance wash using deionized water, plush microfiber mitts, and filtered warm air drying.',
    fullDescription:
      'Protect your investment from swirl-inducing roadside washes. Our Premium Car Wash pairs deionized spotless water with luxury snow foams, plush Korean microfiber towels, and touchless air blowers.',
    image: STUDIO_IMAGES.ceramicBeading,
    imagePosition: 'object-[70%_35%]',
    defaultPrice: 'Upon Inspection',
    deliverables: [
      'Touchless pre-wash & thick pH-balanced snow foam soak',
      'Ultra-soft microfiber contact wash with grit-guarded buckets',
      'Filtered warm-air blow-dry preventing water spots & drips',
      'Quick interior vacuum, glass clarity & satin tire dressing',
    ],
  },
];

export interface TransformationPreset {
  id: string;
  title: string;
  subtitle: string;
  beforeLabel: string;
  afterLabel: string;
  image: string;
  beforeFilter: string;
  showSwirls: boolean;
  summary: string;
}

export const TRANSFORMATIONS: TransformationPreset[] = [
  {
    id: 'paint-correction',
    title: 'Multi-Stage Paint Correction',
    subtitle: 'Swirl & Haze Removal · Mirror Clearcoat Restoration',
    beforeLabel: 'Before · Swirls & Oxidation',
    afterLabel: 'After · Corrected Mirror Gloss',
    image: STUDIO_IMAGES.mirrorFinish,
    beforeFilter: 'brightness(0.84) contrast(0.76) saturate(0.72) blur(0.45px)',
    showSwirls: true,
    summary:
      'Drag the slider to compare oxidized, wash-marred clearcoat against our leveled, hologram-free liquid finish.',
  },
  {
    id: 'ceramic-armor',
    title: '9H Nano-Ceramic Protection',
    subtitle: 'Hydrophobic Beading · Deep Wet-Look Richness',
    beforeLabel: 'Before · Unsealed Flat Surface',
    afterLabel: 'After · Ceramic Coated Depth',
    image: STUDIO_IMAGES.ceramicBeading,
    beforeFilter: 'brightness(0.78) contrast(0.78) saturate(0.65) sepia(0.14)',
    showSwirls: true,
    summary:
      'High-solids SiO2 chemistry seals microscopic paint pores, delivering extreme water beading and deep warm contrast.',
  },
  {
    id: 'cabin-restoration',
    title: 'Leather & Cabin Restoration',
    subtitle: 'Matte Factory Finish · Pore Deep Conditioning',
    beforeLabel: 'Before · Dull & Grime Film',
    afterLabel: 'After · Satin Restored Cabin',
    image: STUDIO_IMAGES.interiorLuxury,
    beforeFilter: 'brightness(0.74) contrast(0.76) saturate(0.68) sepia(0.18)',
    showSwirls: false,
    summary:
      'Steam extraction and pH-balanced leather nourishment remove years of UV film while restoring supple factory matte texture.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Luxury Sports Cars'
    | 'Interior Detailing'
    | 'Ceramic Coating'
    | 'Paint Correction'
    | 'Professional Detailing Work';
  caption: string;
  image: string;
  imagePosition?: string;
  spanClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-1',
    title: 'Obsidian Supercar Studio Finish',
    category: 'Luxury Sports Cars',
    caption: 'Full exterior decontamination, multi-stage correction, and ceramic sealant under studio hex lighting.',
    image: STUDIO_IMAGES.heroStudio,
    imagePosition: 'object-center',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gallery-2',
    title: 'Hydrophobic Beading Architecture',
    category: 'Ceramic Coating',
    caption: 'Tight water contact angles demonstrating peak 9H nano-ceramic surface tension.',
    image: STUDIO_IMAGES.ceramicBeading,
    imagePosition: 'object-center',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gallery-3',
    title: 'Quilted Leather & Alcantara Care',
    category: 'Interior Detailing',
    caption: 'Deep-cleaned quilted hides and brushed anodized console finished to zero-gloss OEM satin.',
    image: STUDIO_IMAGES.interiorLuxury,
    imagePosition: 'object-center',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gallery-4',
    title: 'Precision Machine Compounding',
    category: 'Paint Correction',
    caption: 'Calibrated dual-action correction isolating micro-marring across contoured fenders.',
    image: STUDIO_IMAGES.paintCorrection,
    imagePosition: 'object-center',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gallery-5',
    title: 'Liquid-Black Hood Reflection',
    category: 'Luxury Sports Cars',
    caption: 'Distortion-free architectural reflections following jeweling polish and infrared curing.',
    image: STUDIO_IMAGES.mirrorFinish,
    imagePosition: 'object-center',
    spanClass: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 'gallery-6',
    title: 'Swirl-Finder LED Inspection',
    category: 'Professional Detailing Work',
    caption: 'Panel-by-panel optical inspection inside our controlled Samanabad Town studio bay.',
    image: STUDIO_IMAGES.aboutWorkshop,
    imagePosition: 'object-center',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Premium Attention to Detail',
    description:
      'Every emblem recess, panel gap, brake caliper, and leather stitch is inspected under multi-kelvin detailing lights so nothing leaves half-finished.',
  },
  {
    number: '02',
    title: 'Professional Car Care',
    description:
      'We use dedicated microfiber protocols, pH-calibrated chemistry, and clearcoat depth gauges—protecting delicate factory finishes against swirl damage.',
  },
  {
    number: '03',
    title: 'Quality-Focused Service',
    description:
      'Never rushed volume washes. Every appointment is scheduled with dedicated studio bay time so coatings cure properly and correction passes stay thorough.',
  },
  {
    number: '04',
    title: 'Customer Satisfaction',
    description:
      'Transparent walk-around assessments before work begins, honest recommendations tailored to your car, and guided post-detailing maintenance care.',
  },
  {
    number: '05',
    title: 'Luxury Experience',
    description:
      'A refined, climate-conscious automotive studio on Main Road, Samanabad Town, built for owners who treat their vehicle as an investment.',
  },
];

export interface OpeningHourRow {
  id: string;
  days: string;
  hours: string;
}

export const DEFAULT_OPENING_HOURS: OpeningHourRow[] = [
  { id: 'mon-thu', days: 'Monday – Thursday', hours: '10:00 AM – 9:00 PM' },
  { id: 'fri', days: 'Friday', hours: '2:30 PM – 10:00 PM' },
  { id: 'sat', days: 'Saturday', hours: '10:00 AM – 10:00 PM' },
  { id: 'sun', days: 'Sunday', hours: 'By Appointment' },
];

export interface SampleReview {
  id: string;
  authorLabel: string;
  vehicleLabel: string;
  serviceLabel: string;
  quote: string;
}

export const DEFAULT_SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'sample-1',
    authorLabel: 'Sample Client Placeholder 01',
    vehicleLabel: 'Luxury Sedan · Ceramic Coating',
    serviceLabel: 'Ceramic Coating & Paint Correction',
    quote:
      'Replace this sample placeholder with verified client feedback after studio delivery. Highlight paint depth, hydrophobic beading, and studio handover clarity.',
  },
  {
    id: 'sample-2',
    authorLabel: 'Sample Client Placeholder 02',
    vehicleLabel: 'Performance Coupe · Full Detail',
    serviceLabel: 'Exterior Detailing & Interior Restoration',
    quote:
      'Editable review slot for Vera Detailing Studio. Use this space to showcase real customer impressions regarding swirl removal and leather conditioning.',
  },
  {
    id: 'sample-3',
    authorLabel: 'Sample Client Placeholder 03',
    vehicleLabel: 'SUV · Paint Protection',
    serviceLabel: 'Paint Protection & Maintenance Wash',
    quote:
      'Sample testimonial template ready for your verified Google or WhatsApp client reviews once published by the studio owner.',
  },
];
