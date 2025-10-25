/**
 * SkillForge Course & Module System
 * Structured electrical apprenticeship curriculum
 */

export interface Module {
  id: string;
  title: string;
  description: string;
  duration: string; // e.g., "2 weeks"
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  prerequisites?: string[]; // Module IDs
  objectives: string[];
  topics: string[];
  necReferences: string[];
  hoursRequired: number; // Apprenticeship hours
  order: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  level: 'year-1' | 'year-2' | 'year-3' | 'year-4';
  totalHours: number;
  modules: Module[];
  certification?: string;
}

/**
 * Year 1: Fundamentals
 */
export const year1Modules: Module[] = [
  {
    id: 'nec-basics',
    title: 'NEC Basics & Code Navigation',
    description: 'Learn to navigate and understand the National Electrical Code',
    duration: '2 weeks',
    difficulty: 'beginner',
    order: 1,
    objectives: [
      'Understand the structure of the NEC',
      'Navigate code chapters and articles',
      'Identify key sections for common applications'
    ],
    topics: [
      'NEC organization and layout',
      'Code chapters overview',
      'Using the index effectively',
      'Understanding code language'
    ],
    necReferences: ['NEC Chapter 1', 'NEC Chapter 9'],
    hoursRequired: 80
  },
  {
    id: 'safety-fundamentals',
    title: 'Electrical Safety Fundamentals',
    description: 'Essential safety practices for electrical work',
    duration: '3 weeks',
    difficulty: 'beginner',
    order: 2,
    objectives: [
      'Identify electrical hazards',
      'Apply LOTO procedures',
      'Use PPE correctly',
      'Respond to emergencies'
    ],
    topics: [
      'Arc flash protection',
      'Lockout/Tagout (LOTO)',
      'Personal Protective Equipment (PPE)',
      'First aid for electrical injuries',
      'OSHA requirements'
    ],
    necReferences: ['NEC Article 110', 'NFPA 70E'],
    hoursRequired: 120
  },
  {
    id: 'basic-circuits',
    title: 'Basic Circuit Theory',
    description: 'Understand electrical circuits and Ohm\'s Law',
    duration: '4 weeks',
    difficulty: 'beginner',
    order: 3,
    prerequisites: ['nec-basics'],
    objectives: [
      'Apply Ohm\'s Law',
      'Calculate power in circuits',
      'Understand series and parallel circuits',
      'Measure voltage, current, and resistance'
    ],
    topics: [
      'Voltage, current, and resistance',
      'Ohm\'s Law applications',
      'Series circuits',
      'Parallel circuits',
      'Power calculations (Watts Law)'
    ],
    necReferences: ['NEC Chapter 2'],
    hoursRequired: 160
  },
  {
    id: 'wire-sizing',
    title: 'Wire Sizing & Ampacity',
    description: 'Learn to properly size electrical conductors',
    duration: '3 weeks',
    difficulty: 'beginner',
    order: 4,
    prerequisites: ['basic-circuits'],
    objectives: [
      'Use NEC ampacity tables',
      'Calculate wire size for circuits',
      'Apply derating factors',
      'Understand temperature ratings'
    ],
    topics: [
      'Conductor types (THHN, THWN, etc.)',
      'Ampacity tables',
      'Temperature correction factors',
      'Conduit fill calculations',
      'Voltage drop'
    ],
    necReferences: ['NEC Article 310', 'NEC Table 310.15(B)(16)'],
    hoursRequired: 120
  },
  {
    id: 'residential-wiring',
    title: 'Residential Wiring Methods',
    description: 'Common wiring techniques for residential installations',
    duration: '6 weeks',
    difficulty: 'beginner',
    order: 5,
    prerequisites: ['wire-sizing'],
    objectives: [
      'Install NM cable correctly',
      'Wire switches and receptacles',
      'Understand circuit requirements',
      'Follow residential codes'
    ],
    topics: [
      'Romex (NM cable) installation',
      'Outlet and switch wiring',
      'Kitchen and bathroom circuits',
      'Bedroom circuit requirements',
      'AFCI and GFCI requirements'
    ],
    necReferences: ['NEC Article 210', 'NEC Article 334', 'NEC Article 406'],
    hoursRequired: 240
  }
];

/**
 * Year 2: Intermediate Skills
 */
export const year2Modules: Module[] = [
  {
    id: 'grounding-bonding',
    title: 'Grounding & Bonding Systems',
    description: 'Master grounding and bonding requirements',
    duration: '4 weeks',
    difficulty: 'intermediate',
    order: 6,
    prerequisites: ['residential-wiring'],
    objectives: [
      'Understand grounding vs bonding',
      'Size grounding electrodes',
      'Install grounding systems',
      'Apply bonding requirements'
    ],
    topics: [
      'Grounding electrode systems',
      'Equipment grounding',
      'Bonding jumpers',
      'Grounding electrode conductors',
      'Service grounding'
    ],
    necReferences: ['NEC Article 250'],
    hoursRequired: 160
  },
  {
    id: 'commercial-wiring',
    title: 'Commercial Wiring Methods',
    description: 'Commercial electrical installations and techniques',
    duration: '8 weeks',
    difficulty: 'intermediate',
    order: 7,
    prerequisites: ['grounding-bonding'],
    objectives: [
      'Install EMT and rigid conduit',
      'Wire commercial circuits',
      'Understand 3-phase power',
      'Install commercial equipment'
    ],
    topics: [
      'Conduit systems (EMT, RMC, IMC)',
      'Wire pulling techniques',
      '3-phase circuits',
      'Commercial load calculations',
      'Emergency lighting',
      'Exit signs'
    ],
    necReferences: ['NEC Article 220', 'NEC Article 358', 'NEC Article 700'],
    hoursRequired: 320
  },
  {
    id: 'motor-controls',
    title: 'Motor Controls & Starters',
    description: 'Motor installation and control systems',
    duration: '5 weeks',
    difficulty: 'intermediate',
    order: 8,
    prerequisites: ['commercial-wiring'],
    objectives: [
      'Size motor circuits',
      'Install motor starters',
      'Understand motor protection',
      'Wire motor control circuits'
    ],
    topics: [
      'Motor nameplate data',
      'Motor circuit calculations',
      'Contactors and starters',
      'Overload protection',
      'Motor control circuits',
      'VFDs (Variable Frequency Drives)'
    ],
    necReferences: ['NEC Article 430'],
    hoursRequired: 200
  },
  {
    id: 'transformers',
    title: 'Transformers & Distribution',
    description: 'Transformer installation and power distribution',
    duration: '4 weeks',
    difficulty: 'intermediate',
    order: 9,
    prerequisites: ['commercial-wiring'],
    objectives: [
      'Understand transformer operation',
      'Calculate transformer sizing',
      'Install transformers safely',
      'Wire distribution panels'
    ],
    topics: [
      'Transformer types',
      'Transformer calculations',
      'Delta and Wye configurations',
      'Transformer protection',
      'Distribution panels',
      'Panelboard sizing'
    ],
    necReferences: ['NEC Article 450', 'NEC Article 408'],
    hoursRequired: 160
  }
];

/**
 * Year 3: Advanced Applications
 */
export const year3Modules: Module[] = [
  {
    id: 'industrial-wiring',
    title: 'Industrial Wiring Systems',
    description: 'Heavy industrial electrical installations',
    duration: '8 weeks',
    difficulty: 'advanced',
    order: 10,
    prerequisites: ['motor-controls', 'transformers'],
    objectives: [
      'Install industrial equipment',
      'Work with high voltage systems',
      'Understand industrial processes',
      'Apply industrial codes'
    ],
    topics: [
      'Industrial switchgear',
      'Medium voltage systems',
      'Industrial motor centers',
      'Power factor correction',
      'Harmonic mitigation',
      'Industrial automation'
    ],
    necReferences: ['NEC Article 490', 'NEC Article 409'],
    hoursRequired: 320
  },
  {
    id: 'fire-alarm',
    title: 'Fire Alarm Systems',
    description: 'Fire alarm installation and programming',
    duration: '4 weeks',
    difficulty: 'advanced',
    order: 11,
    prerequisites: ['commercial-wiring'],
    objectives: [
      'Install fire alarm devices',
      'Program fire alarm panels',
      'Test fire alarm systems',
      'Follow NFPA 72 requirements'
    ],
    topics: [
      'Fire alarm types',
      'Device placement',
      'Circuit classes',
      'System programming',
      'Testing and inspection'
    ],
    necReferences: ['NEC Article 760', 'NFPA 72'],
    hoursRequired: 160
  },
  {
    id: 'renewable-energy',
    title: 'Solar & Renewable Energy Systems',
    description: 'Photovoltaic and renewable energy installations',
    duration: '6 weeks',
    difficulty: 'advanced',
    order: 12,
    prerequisites: ['transformers'],
    objectives: [
      'Install solar PV systems',
      'Size solar components',
      'Understand battery storage',
      'Apply NEC Article 690'
    ],
    topics: [
      'Solar array installation',
      'Inverter selection',
      'Battery storage systems',
      'Grid-tied vs off-grid',
      'Solar calculations',
      'Interconnection requirements'
    ],
    necReferences: ['NEC Article 690', 'NEC Article 705', 'NEC Article 706'],
    hoursRequired: 240
  },
  {
    id: 'data-communications',
    title: 'Low Voltage & Data Communications',
    description: 'Network cabling and communication systems',
    duration: '4 weeks',
    difficulty: 'advanced',
    order: 13,
    prerequisites: ['commercial-wiring'],
    objectives: [
      'Install structured cabling',
      'Terminate CAT6 cables',
      'Install fiber optics',
      'Understand network topology'
    ],
    topics: [
      'CAT5e/CAT6 installation',
      'Fiber optic systems',
      'Network racks',
      'Cable management',
      'Testing and certification',
      'BICSI standards'
    ],
    necReferences: ['NEC Article 800', 'NEC Article 770'],
    hoursRequired: 160
  }
];

/**
 * Year 4: Mastery & Specialization
 */
export const year4Modules: Module[] = [
  {
    id: 'code-mastery',
    title: 'NEC Code Mastery',
    description: 'Advanced code applications and exam preparation',
    duration: '6 weeks',
    difficulty: 'advanced',
    order: 14,
    prerequisites: ['industrial-wiring'],
    objectives: [
      'Master complex code applications',
      'Pass journeyman exam',
      'Interpret code correctly',
      'Apply code to real scenarios'
    ],
    topics: [
      'Complex load calculations',
      'Special occupancies',
      'Code interpretation',
      'Exam strategies',
      'Common code violations',
      'Inspector expectations'
    ],
    necReferences: ['All NEC Articles'],
    hoursRequired: 240
  },
  {
    id: 'service-calculations',
    title: 'Service & Feeder Calculations',
    description: 'Advanced load calculation methods',
    duration: '4 weeks',
    difficulty: 'advanced',
    order: 15,
    prerequisites: ['code-mastery'],
    objectives: [
      'Calculate service sizes',
      'Size feeder circuits',
      'Apply demand factors',
      'Optimize system design'
    ],
    topics: [
      'Service entrance calculations',
      'Feeder sizing',
      'Demand factors',
      'Parallel conductors',
      'Fault current calculations',
      'Coordination studies'
    ],
    necReferences: ['NEC Article 220', 'NEC Article 230', 'NEC Article 215'],
    hoursRequired: 160
  },
  {
    id: 'hazardous-locations',
    title: 'Hazardous Locations (Class I, II, III)',
    description: 'Electrical work in hazardous environments',
    duration: '5 weeks',
    difficulty: 'advanced',
    order: 16,
    prerequisites: ['industrial-wiring'],
    objectives: [
      'Classify hazardous locations',
      'Select proper equipment',
      'Install explosion-proof equipment',
      'Apply Article 500 series'
    ],
    topics: [
      'Class I locations (gases)',
      'Class II locations (dusts)',
      'Class III locations (fibers)',
      'Division 1 vs Division 2',
      'Zone classification',
      'Explosion-proof fittings'
    ],
    necReferences: ['NEC Article 500-516'],
    hoursRequired: 200
  },
  {
    id: 'business-practices',
    title: 'Electrical Business & Contracting',
    description: 'Running an electrical business',
    duration: '3 weeks',
    difficulty: 'advanced',
    order: 17,
    prerequisites: ['code-mastery'],
    objectives: [
      'Estimate electrical jobs',
      'Manage projects',
      'Understand licensing',
      'Run a business'
    ],
    topics: [
      'Job estimating',
      'Project management',
      'Licensing requirements',
      'Insurance and bonding',
      'Business accounting',
      'Customer relations'
    ],
    necReferences: ['N/A'],
    hoursRequired: 120
  }
];

/**
 * Complete Course Structure
 */
export const electricalApprenticeship: Course[] = [
  {
    id: 'year-1',
    title: 'Year 1: Electrical Fundamentals',
    description: 'Foundation skills for electrical apprentices',
    level: 'year-1',
    totalHours: 720,
    modules: year1Modules,
    certification: 'Year 1 Completion Certificate'
  },
  {
    id: 'year-2',
    title: 'Year 2: Intermediate Electrical Skills',
    description: 'Commercial and intermediate electrical work',
    level: 'year-2',
    totalHours: 840,
    modules: year2Modules,
    certification: 'Year 2 Completion Certificate'
  },
  {
    id: 'year-3',
    title: 'Year 3: Advanced Applications',
    description: 'Industrial and specialized electrical systems',
    level: 'year-3',
    totalHours: 880,
    modules: year3Modules,
    certification: 'Year 3 Completion Certificate'
  },
  {
    id: 'year-4',
    title: 'Year 4: Mastery & Journeyman Preparation',
    description: 'Code mastery and business preparation',
    level: 'year-4',
    totalHours: 720,
    modules: year4Modules,
    certification: 'Journeyman Preparation Certificate'
  }
];

/**
 * Get module by ID
 */
export function getModuleById(moduleId: string): Module | undefined {
  const allModules = [
    ...year1Modules,
    ...year2Modules,
    ...year3Modules,
    ...year4Modules
  ];
  return allModules.find(m => m.id === moduleId);
}

/**
 * Get modules for a specific year
 */
export function getModulesByYear(year: 1 | 2 | 3 | 4): Module[] {
  switch (year) {
    case 1: return year1Modules;
    case 2: return year2Modules;
    case 3: return year3Modules;
    case 4: return year4Modules;
    default: return [];
  }
}

/**
 * Check if prerequisites are met
 */
export function prerequisitesMet(
  moduleId: string,
  completedModuleIds: string[]
): boolean {
  const module = getModuleById(moduleId);
  if (!module || !module.prerequisites) return true;

  return module.prerequisites.every(prereq =>
    completedModuleIds.includes(prereq)
  );
}

/**
 * Calculate total hours remaining
 */
export function calculateRemainingHours(
  completedModuleIds: string[],
  targetYear: 1 | 2 | 3 | 4 = 4
): number {
  const allModules = [...year1Modules, ...year2Modules, ...year3Modules, ...year4Modules];
  const requiredModules = allModules.filter(m => m.order <= targetYear * 4 + 1);

  const totalRequired = requiredModules.reduce((sum, m) => sum + m.hoursRequired, 0);
  const completed = requiredModules
    .filter(m => completedModuleIds.includes(m.id))
    .reduce((sum, m) => sum + m.hoursRequired, 0);

  return totalRequired - completed;
}

export default electricalApprenticeship;
