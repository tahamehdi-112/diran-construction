export interface ServiceItem {
  id: string;
  index: string;
  category: 'supply' | 'fabrication' | 'modular';
  categoryLabel: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface FeaturePillar {
  id: string;
  title: string;
  description: string;
  iconName: 'shield' | 'briefcase' | 'layers' | 'handshake';
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  imageAlt: string;
}

export interface ServiceProject {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ValueItem {
  index: string;
  title: string;
  description: string;
}

export const COMPANY_INFO = {
  name: 'Diran Container Services (SMC-Private) Limited',
  shortName: 'Diran Container Services',
  chiefExecutive: 'Mehdi Hassan',
  phones: [
    {display: '0310-8844004', href: 'tel:03108844004'},
    {display: '0305-4004433', href: 'tel:03054004433'},
  ],
  telephone: {display: '05811 459972', href: 'tel:05811459972'},
  email: {
    display: 'dirancontainerservices@gmail.com',
    href: 'mailto:dirancontainerservices@gmail.com',
  },
  address: 'Shop No. 1, Shah Market, Mehsool Chungi, Sakwar, Gilgit, Pakistan.',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Shop+No.+1,+Shah+Market,+Mehsool+Chungi,+Sakwar,+Gilgit,+Pakistan',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Shop+No.+1,+Shah+Market,+Mehsool+Chungi,+Sakwar,+Gilgit,+Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed',
  logoPath: '/assets/company-logo.jpg',
};

export const IMAGES = {
  heroArchitecture: '/src/assets/images/hero_container_architecture_1796379368351.jpg',
  shippingSupply: '/src/assets/images/service_shipping_supply_1796379368483.jpg',
  modificationFabrication: '/src/assets/images/service_modification_fabrication_1796379368865.jpg',
  modularOffices: '/src/assets/images/service_modular_offices_1796379368749.jpg',
  customStructures: '/src/assets/images/service_custom_structures_1796379369331.jpg',
  aboutInterior: '/src/assets/images/about_container_interior_1796379370279.jpg',
};

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'shipping-containers',
    index: '01',
    category: 'supply',
    categoryLabel: 'Supply & Logistics',
    title: 'Shipping Container Solutions',
    shortDescription:
      'Versatile steel shipping containers tailored for commercial storage, project logistics, and structural adaptation.',
    detailedDescription:
      'We provide practical shipping container solutions designed around project site storage, commercial utility, and long-term structural use. Every engagement begins with an assessment of your intended application and site requirements.',
    highlights: [
      'Consultative guidance for storage and operational deployment',
      'Practical configurations suitable for varied site environments',
      'Direct coordination for inspection and project planning',
    ],
    image: IMAGES.shippingSupply,
    imageAlt: 'Corrugated steel shipping containers arranged cleanly in an industrial logistics yard',
  },
  {
    id: 'container-supply',
    index: '02',
    category: 'supply',
    categoryLabel: 'Supply & Logistics',
    title: 'Container Sales & Supply',
    shortDescription:
      'Dependable sourcing and supply of container units aligned with your commercial, construction, or institutional requirements.',
    detailedDescription:
      'Our team assists organizations, contractors, and private clients in sourcing container units suited to their functional goals. We focus on transparent communication and straightforward coordination from initial inquiry onward.',
    highlights: [
      'Requirement-based consultation before unit selection',
      'Support for single-unit and multi-unit project needs',
      'Clear coordination from inquiry through handover',
    ],
    image: IMAGES.heroArchitecture,
    imageAlt: 'Modern blue and white container units deployed in a commercial yard',
  },
  {
    id: 'container-modification',
    index: '03',
    category: 'fabrication',
    categoryLabel: 'Engineering & Craft',
    title: 'Container Modification',
    shortDescription:
      'Purposeful structural alterations including doors, window openings, partitioning, insulation, and interior finishing.',
    detailedDescription:
      'Standard container shells can be transformed into functional workspaces, retail units, or site facilities through careful structural modification. Our approach emphasizes clean workmanship, structural integrity, and usability.',
    highlights: [
      'Custom door, window, and ventilation cutouts',
      'Interior partitioning, lining, and practical layout adjustments',
      'Exterior finishing aligned with corporate or project aesthetics',
    ],
    image: IMAGES.modificationFabrication,
    imageAlt: 'Engineers performing precision steel fabrication and window cutout work on a blue container',
  },
  {
    id: 'container-fabrication',
    index: '04',
    category: 'fabrication',
    categoryLabel: 'Engineering & Craft',
    title: 'Container Fabrication',
    shortDescription:
      'Custom metalwork, structural framing, reinforcement, and fabricated assemblies built for durability and utility.',
    detailedDescription:
      'From reinforced structural frames to bespoke steel fittings, our fabrication work supports container-based builds and related construction requirements. Every assembly is planned with careful attention to structural stability and clean finish.',
    highlights: [
      'Structural steel reinforcement and custom framing',
      'Fabricated staircases, canopies, and external steel fixtures',
      'Focused quality checks on joints, welds, and protective coatings',
    ],
    image: IMAGES.aboutInterior,
    imageAlt: 'Finished steel-framed container workspace showing clean structural fabrication and interior layout',
  },
  {
    id: 'modular-structures',
    index: '05',
    category: 'modular',
    categoryLabel: 'Modular Construction',
    title: 'Modular Container Structures',
    shortDescription:
      'Pre-engineered multi-unit modular buildings and container-based site offices engineered for practical deployment.',
    detailedDescription:
      'Modular container architecture offers an adaptable path for creating offices, accommodation units, and multi-room facilities. We work closely with clients to plan modular layouts that balance durability, comfort, and efficient space utilization.',
    highlights: [
      'Container-based site offices and operational workspaces',
      'Multi-unit layouts designed for expandable functionality',
      'Clean architectural integration of glazing and exterior cladding',
    ],
    image: IMAGES.modularOffices,
    imageAlt: 'Two-story modular container office building with glass entrance and clean concrete walkway',
  },
  {
    id: 'custom-projects',
    index: '06',
    category: 'modular',
    categoryLabel: 'Modular Construction',
    title: 'Custom Container Projects',
    shortDescription:
      'Tailored container-based builds developed around your site conditions, architectural vision, and operational goals.',
    detailedDescription:
      'When standard layouts are not enough, we collaborate with clients on bespoke container projects—ranging from multi-level commercial facilities to specialized site structures designed around specific functional briefs.',
    highlights: [
      'Collaborative project scoping from concept to execution',
      'Adaptable designs suited to regional terrain and site access',
      'Dedicated point of contact throughout the project lifecycle',
    ],
    image: IMAGES.customStructures,
    imageAlt: 'Custom multi-container commercial complex with external steel staircase and upper terrace',
  },
];

export const SERVICE_PROJECTS: ServiceProject[] = [
  {
    id: 'project-modular-offices',
    index: '01',
    title: 'Multi-Unit Modular Offices',
    description:
      'Connected, multi-level workspaces with exterior stairs and covered walkways for practical day-to-day access.',
    image: '/assets/services/1.jpeg',
    imageAlt: 'Completed modular office units with blue trim and external access stairs',
  },
  {
    id: 'project-exterior-cladding',
    index: '02',
    title: 'Exterior Cladding & Access',
    description:
      'A close look at exterior wall panels, steel framing, and the raised walkway during a building fit-out.',
    image: '/assets/services/2.jpeg',
    imageAlt: 'Modular building exterior with wall panels and raised steel walkway',
  },
  {
    id: 'project-interior-fitout',
    index: '03',
    title: 'Interior Fit-Out & Roof Framing',
    description:
      'Interior wall panels and overhead steel trusses coming together to shape a bright, functional space.',
    image: '/assets/services/3.jpeg',
    imageAlt: 'Interior fit-out showing wall panels, roof trusses, and construction materials',
  },
  {
    id: 'project-wide-access-conversion',
    index: '04',
    title: 'Wide-Access Container Conversion',
    description:
      'An open-sided steel unit with a clear-span interior, suited to flexible workshop and storage layouts.',
    image: '/assets/services/4.jpeg',
    imageAlt: 'Open-sided steel container conversion with a wide, unobstructed interior',
  },
  {
    id: 'project-remote-site-build',
    index: '05',
    title: 'Remote-Site Modular Build',
    description:
      'A steel-framed, multi-room facility taking shape on a mountain site with challenging terrain.',
    image: '/assets/services/5.jpeg',
    imageAlt: 'Steel-framed modular building under construction on a rocky mountain site',
  },
  {
    id: 'project-floor-installation',
    index: '06',
    title: 'Floor Panel Installation',
    description:
      'Floor panels are fitted across the structural frame as the interior moves toward a usable finish.',
    image: '/assets/services/6.jpeg',
    imageAlt: 'Workers fitting floor panels over the steel frame inside a modular building',
  },
  {
    id: 'project-site-access',
    index: '07',
    title: 'Remote Site Access',
    description:
      'Mountain access routes and ground conditions are important considerations when planning a remote build.',
    image: '/assets/services/7.jpeg',
    imageAlt: 'Rocky mountain access road leading through a remote construction area',
  },
  {
    id: 'project-panel-installation',
    index: '08',
    title: 'Wall Panel & Window Installation',
    description:
      'Exterior panels and window openings define the building envelope as the modular structure comes together.',
    image: '/assets/services/8.jpeg',
    imageAlt: 'Modular building structure with installed wall panels and window openings',
  },
  {
    id: 'project-building-envelope',
    index: '09',
    title: 'Multi-Room Building Envelope',
    description:
      'A wide view of the steel frame, room divisions, and exterior panels in a multi-unit site build.',
    image: '/assets/services/9.jpeg',
    imageAlt: 'Wide modular building under construction with steel framing and exterior panels',
  },
  {
    id: 'project-covered-walkways',
    index: '10',
    title: 'Covered Walkways & Building Access',
    description:
      'Covered outdoor circulation links the facility spaces and provides sheltered access around the site.',
    image: '/assets/services/10.jpeg',
    imageAlt: 'Modular facility with covered access areas and an elevated walkway',
  },
  {
    id: 'project-steel-frame-assembly',
    index: '11',
    title: 'On-Site Steel Frame Assembly',
    description:
      'The structural frame is assembled on site to establish the main lines of the modular building.',
    image: '/assets/services/11.jpeg',
    imageAlt: 'Steel frame being assembled on site against a mountain backdrop',
  },
  {
    id: 'project-walkway-frame',
    index: '12',
    title: 'Elevated Walkway Framework',
    description:
      'Steel supports and walkway framing create a practical route alongside the building exterior.',
    image: '/assets/services/12.jpeg',
    imageAlt: 'Elevated steel walkway framework alongside a modular building',
  },
  {
    id: 'project-structural-installation',
    index: '13',
    title: 'Structural Installation',
    description:
      'A site view of the building frame as the team installs structural members and prepares wall sections.',
    image: '/assets/services/13.jpeg',
    imageAlt: 'Steel structural members being installed at a remote building site',
  },
  {
    id: 'project-material-delivery',
    index: '14',
    title: 'Materials Delivery',
    description:
      'Building components arrive together, helping keep materials organized for the next stage of site work.',
    image: '/assets/services/14.jpeg',
    imageAlt: 'Construction materials secured together for transport to a project site',
  },
  {
    id: 'project-exterior-access',
    index: '15',
    title: 'Exterior Access & Finishing',
    description:
      'The exterior access structure and steelwork take shape around the facility in its mountain setting.',
    image: '/assets/services/15.jpeg',
    imageAlt: 'Exterior steel access framework beside a modular facility in the mountains',
  },
];

export const WHY_CHOOSE_US: FeaturePillar[] = [
  {
    id: 'reliable-solutions',
    title: 'Reliable Solutions',
    description:
      'Practical container and construction-related solutions planned around real project demands and dependable performance.',
    iconName: 'shield',
  },
  {
    id: 'professional-approach',
    title: 'Professional Approach',
    description:
      'Clear communication, structured planning, and disciplined execution from your first inquiry through project completion.',
    iconName: 'briefcase',
  },
  {
    id: 'quality-focused',
    title: 'Quality-Focused Work',
    description:
      'Careful attention to structural fabrication, clean finishing, and durable materials across every unit we deliver.',
    iconName: 'layers',
  },
  {
    id: 'customer-satisfaction',
    title: 'Customer Satisfaction',
    description:
      'Every project is shaped around client requirements, ensuring solutions that align smoothly with your operational goals.',
    iconName: 'handshake',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-1',
    title: 'Multi-Unit Modular Complex',
    caption: 'Two-level container office architecture featuring clean steel cladding and full-height glazing.',
    category: 'Modular Architecture',
    image: IMAGES.heroArchitecture,
    imageAlt: 'Two-story corporate blue modular container office complex against mountain terrain',
  },
  {
    id: 'gallery-2',
    title: 'Container Site Office & Studio',
    caption: 'Contemporary prefabricated office module designed for commercial sites and administrative teams.',
    category: 'Container Offices',
    image: IMAGES.modularOffices,
    imageAlt: 'Modern container-based office exterior with glass facade and clean concrete walkway',
  },
  {
    id: 'gallery-3',
    title: 'Structural Modification Bay',
    caption: 'Precision cutting, steel reinforcement, and custom framing during container fabrication.',
    category: 'Fabrication',
    image: IMAGES.modificationFabrication,
    imageAlt: 'Workshop fabrication and welding on a structural blue steel container',
  },
  {
    id: 'gallery-4',
    title: 'Custom Commercial Facility',
    caption: 'Integrated external steel staircase, terrace deck, and multi-container commercial layout.',
    category: 'Custom Structures',
    image: IMAGES.customStructures,
    imageAlt: 'Custom multi-container building with external steel stairs in a mountain valley',
  },
  {
    id: 'gallery-5',
    title: 'Finished Workspace Interior',
    caption: 'Insulated interior framing, clean wall paneling, and daylight-oriented office conversion.',
    category: 'Interior Conversion',
    image: IMAGES.aboutInterior,
    imageAlt: 'Clean modern interior workspace converted inside a structural shipping container',
  },
  {
    id: 'gallery-6',
    title: 'ISO Container Yard Supply',
    caption: 'Organized steel shipping containers ready for commercial storage, logistics, or adaptation.',
    category: 'Container Supply',
    image: IMAGES.shippingSupply,
    imageAlt: 'Stacked blue and slate ISO shipping containers in an organized logistics yard',
  },
];

export const ABOUT_CONTENT = {
  overviewParagraphs: [
    'Diran Container Services (SMC-Private) Limited is a container services and construction-related company headquartered in Gilgit, Pakistan. Under the leadership of Chief Executive Mehdi Hassan, the company focuses on delivering practical, well-built container solutions tailored to commercial, institutional, and private project needs.',
    'From shipping container supply and structural modification to custom fabrication and modular container structures, we approach every assignment with careful planning, clean workmanship, and straightforward client communication.',
  ],
  mission:
    'To provide dependable, thoughtfully executed container solutions and construction-related services that meet each client’s practical needs through disciplined workmanship and responsive service.',
  vision:
    'To be recognized across the region as a trusted partner for modern container structures, fabrication, and modular building solutions built on integrity and consistent quality.',
  values: [
    {
      index: '01',
      title: 'Structural Integrity',
      description:
        'Prioritizing sound engineering practices, durable materials, and clean fabrication details across every unit.',
    },
    {
      index: '02',
      title: 'Transparent Communication',
      description:
        'Maintaining clear, honest discussions around scope, project requirements, and timelines from day one.',
    },
    {
      index: '03',
      title: 'Adaptable Craftsmanship',
      description:
        'Tailoring container layouts, interiors, and exterior finishes to suit diverse environments and operational uses.',
    },
    {
      index: '04',
      title: 'Client Accountability',
      description:
        'Taking ownership of our commitments and supporting our clients attentively before, during, and after project delivery.',
    },
  ] as ValueItem[],
  commitmentPoints: [
    'Listening carefully to your spatial, structural, and operational requirements before recommending a solution.',
    'Providing practical, honest guidance tailored to local terrain and site conditions in Gilgit and surrounding areas.',
    'Maintaining tidy, dependable workmanship throughout container modification, fabrication, and modular assembly.',
    'Building lasting professional relationships grounded in trust and consistent customer satisfaction.',
  ],
};
