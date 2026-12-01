export interface CapabilityItem {
  id: string;
  title: string;
  domain: string;
  deliverable: string;
  summary: string;
  metricsLabel: string;
  metricsValue: string;
  featured?: boolean;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  clientType: string;
  domain: 'Cardiorespiratory' | 'Environmental' | 'Metabolic';
  timeframe: string;
  headlineMetric: string;
  headlineUnit: string;
  baselineComparison: string;
  summary: string;
  methodology: string[];
  imageUrl?: string;
  imageAlt?: string;
}

export interface EngagementTier {
  id: string;
  name: string;
  duration: string;
  cadence: string;
  scope: string;
  deliverables: string[];
}

export const HERO_METRICS = [
  {
    label: 'Validation Trials Led',
    value: '42',
    unit: 'IRB Protocols',
    context: '2018–2026 Cohort Archive',
  },
  {
    label: 'Biosensor Error Reduction',
    value: '−68%',
    unit: 'Mean RMSE',
    context: 'Optical PPG vs. ECG / Gas Exchange',
  },
  {
    label: 'Regulatory Submissions',
    value: '11',
    unit: '510(k) & De Novo',
    context: 'Clinical Accuracy Dossiers',
  },
  {
    label: 'Physiological Domains',
    value: '4',
    unit: 'Core Systems',
    context: 'Cardiopulmonary · Thermal · ANS · Metabolic',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'cardiorespiratory',
    title: 'Cardiorespiratory & VO₂ Kinetics Modeling',
    domain: 'Gas Exchange · Optical Telemetry',
    deliverable: 'Algorithm Calibration & Reference Validation',
    summary:
      'We design graded ergometry and ambulatory validation studies that benchmark wearable PPG, chest-strap ECG, and respiratory rate estimators against breath-by-breath metabolic carts and arterialized blood lactate.',
    metricsLabel: 'Typical Validation Error Target',
    metricsValue: '≤ 3.2% MAE',
    featured: true,
  },
  {
    id: 'thermoregulation',
    title: 'Thermoregulation & Environmental Stress',
    domain: 'Hyperthermia · Hypoxia · Cold Immersion',
    deliverable: 'Chamber Protocols & Countermeasure SOPs',
    summary:
      'Quantitative core-temperature modeling, sweat electrolyte kinetics, and hypoxic exposure thresholds for aerospace crew systems, industrial PPE manufacturers, and endurance engineering teams.',
    metricsLabel: 'Thermal Strain Prediction Window',
    metricsValue: '+45 min lead',
  },
  {
    id: 'autonomic-hrv',
    title: 'Autonomic Nervous System & HRV Architecture',
    domain: 'Vagal Tone · Circadian Recovery',
    deliverable: 'Artifact Rejection & Readiness Scoring Logic',
    summary:
      'Separating genuine parasympathetic recovery signals (RMSSD, respiratory sinus arrhythmia, baroreflex sensitivity) from motion artifact, ectopic beats, and sleep-stage transitions in noisy ambulatory streams.',
    metricsLabel: 'Motion Artifact Rejection Gain',
    metricsValue: '2.8× SNR',
  },
  {
    id: 'metabolic-trials',
    title: 'Metabolic & Glycemic Study Design',
    domain: 'CGM Curves · Substrate Oxidation',
    deliverable: 'IRB Protocol Authoring & Endpoint Selection',
    summary:
      'End-to-end human clinical study architectures for continuous glucose monitoring, oral glucose tolerance kinetics, respiratory exchange ratio (RER) shifts, and postprandial autonomic responses.',
    metricsLabel: 'Sample Power Efficiency',
    metricsValue: '−28% N needed',
    featured: true,
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'wearable-vo2-510k',
    title: 'Ambulatory VO₂max Estimation & Motion Artifact Filtering',
    clientType: 'Series B Clinical Wearable Manufacturer',
    domain: 'Cardiorespiratory',
    timeframe: '14 Weeks · N = 142 Participants',
    headlineMetric: '±3.1%',
    headlineUnit: 'Validation RMSE vs. Metabolic Cart',
    baselineComparison: 'Reduced from ±11.4% baseline error',
    summary:
      'Re-architected sub-maximal heart-rate-to-oxygen-uptake calibration curves across diverse skin phototypes and variable cadence intervals, enabling an FDA 510(k) accuracy submission without requiring maximal exhaustion tests.',
    methodology: [
      'Dual-wavelength PPG motion-compensation benchmarked against 12-lead Holter ECG.',
      'Stratified Fitzpatrick I–VI cohort across ramp ergometry and free-living stair protocols.',
      'Authored statistical Bland-Altman equivalence package for regulatory review.',
    ],
    imageUrl: '/src/assets/images/case_wearable_sensor_1796153746993.jpg',
    imageAlt: 'Titanium and dark glass clinical physiological biosensor resting on slate stone',
  },
  {
    id: 'aerospace-hypoxic-thermal',
    title: 'Hypoxic & Thermal Cabin Fatigue Countermeasures',
    clientType: 'Commercial Aerospace Crew Systems',
    domain: 'Environmental',
    timeframe: '18 Weeks · 12-Hour Chamber Trials',
    headlineMetric: '−38%',
    headlineUnit: 'Reaction-Time Drift Under Load',
    baselineComparison: 'Measured at 2,400m equivalent cabin altitude & 31°C WBGT',
    summary:
      'Built an environmental physiology testing matrix inside a normobaric hypoxic-thermal chamber to evaluate micro-cooling vests, hydration osmolarity schedules, and paced breathing intervals on cognitive vigilance.',
    methodology: [
      'Continuous ingestible core-pill telemetry paired with skin-flux thermistors.',
      'End-tidal CO₂ and SpO₂ desaturation slopes mapped to psychomotor vigilance scores.',
      'Delivered operational hydration and thermal-offloading schedules for long-haul crews.',
    ],
    imageUrl: '/src/assets/images/case_environmental_chamber_1796153747977.jpg',
    imageAlt: 'Environmental physiology testing chamber with stainless telemetry wall and glass observation window',
  },
  {
    id: 'metabolic-cgm-protocol',
    title: 'Postprandial Glycemic Variability & Substrate Oxidation Study',
    clientType: 'Metabolic Diagnostics & Nutrition Platform',
    domain: 'Metabolic',
    timeframe: '10 Weeks · N = 64 Crossover Cohort',
    headlineMetric: '2.4×',
    headlineUnit: 'Endpoint Signal-to-Noise Ratio',
    baselineComparison: 'Lowered per-participant lab cost by $640',
    summary:
      'Replaced a brittle multi-visit clamp protocol with a standardized mixed-meal indirect calorimetry and dual-CGM lag-corrected crossover design, cutting participant attrition from 29% to 6%.',
    methodology: [
      'Deconvolved interstitial CGM sensor lag against venous plasma glucose timestamps.',
      'Quantified carbohydrate-to-lipid oxidation crossover via resting and low-intensity RER.',
      'Standardized pre-visit glycogen and circadian light controls across two clinical sites.',
    ],
  },
];

export const ENGAGEMENT_TIERS: EngagementTier[] = [
  {
    id: 'audit',
    name: 'Protocol & Algorithm Audit',
    duration: '2 Weeks',
    cadence: 'Fixed Scope · Executive Brief',
    scope:
      'Rapid technical review of existing study designs, wearable signal pipelines, or physiological claims before capital is committed to human trials.',
    deliverables: [
      'Conflicting-variable & confounder risk matrix',
      'Sample-size power and reference-instrument specification',
      'Annotated review of physiological assumptions & failure modes',
    ],
  },
  {
    id: 'validation',
    name: 'Validation Study Architecture',
    duration: '8–16 Weeks',
    cadence: 'Milestone-Based · Lab & Data',
    scope:
      'Full protocol authoring, university or CRO lab selection, IRB submission support, and gold-standard physiological data modeling.',
    deliverables: [
      'IRB-ready human protocol & inclusion/exclusion criteria',
      'Sensor-to-reference time-sync & calibration pipeline',
      'Regulatory-grade Bland-Altman & subgroup equivalence report',
    ],
  },
  {
    id: 'fractional',
    name: 'Fractional Chief Physiologist',
    duration: 'Quarterly Retainer',
    cadence: 'Embedded Advisory · 2 Days/Wk',
    scope:
      'Ongoing physiological leadership for R&D hardware, therapeutics, and human performance teams scaling clinical evidence.',
    deliverables: [
      'Weekly engineering & clinical science design reviews',
      'IP & whitepaper scientific co-authoring',
      'FDA / investor scientific diligence representation',
    ],
  },
];

export const PRINCIPAL_PROFILE = {
  name: 'Dr. Elena Lindqvist, PhD',
  role: 'Principal Physiologist & Founder',
  credentials: 'Applied Cardiopulmonary & Environmental Physiology · 16 Years Clinical & R&D Advisory',
  bio: 'Before founding Vespera Physiology, Dr. Lindqvist directed human environmental chamber trials for aerospace life-support systems and led biosignal validation programs for Class II clinical wearables. Her consulting practice bridges the gap between wet-lab human physiology and real-world engineering teams.',
  quote:
    'Most physiological products fail not because the sensors lack precision, but because the underlying human study ignored circadian drift, peripheral vasoconstriction, or inter-individual lactate kinetics.',
  imageUrl: '/src/assets/images/principal_physiologist_portrait_1796153748047.jpg',
  imageAlt: 'Dr. Elena Lindqvist standing inside a modern physiology research laboratory',
};
