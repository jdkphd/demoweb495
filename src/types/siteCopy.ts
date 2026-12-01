import {
  CAPABILITIES,
  CASE_STUDIES,
  CaseStudyItem,
  ENGAGEMENT_TIERS,
  HERO_METRICS,
  PRINCIPAL_PROFILE,
} from '../data/consultingData';

export interface EditableMetricItem {
  label: string;
  value: string;
  unit: string;
  context: string;
}

export interface EditableCapabilityItem {
  id: string;
  title: string;
  domain: string;
  deliverable: string;
  summary: string;
  metricsLabel: string;
  metricsValue: string;
  featured?: boolean;
}

export interface EditableCaseStudyItem extends CaseStudyItem {}

export interface EditableEngagementTier {
  id: string;
  name: string;
  duration: string;
  cadence: string;
  scope: string;
  deliverables: string[];
}

export interface SiteCopy {
  brandName: string;
  headerCta: string;
  heroKicker: string;
  heroHeadline: string;
  heroLead: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroCaptionSplit: string;
  heroCaptionCentered: string;
  heroMetrics: EditableMetricItem[];
  capabilitiesEyebrow: string;
  capabilitiesTitle: string;
  capabilitiesIntro: string;
  capabilities: EditableCapabilityItem[];
  calibrationEyebrow: string;
  calibrationTitle: string;
  calibrationIntro: string;
  caseStudiesEyebrow: string;
  caseStudiesTitle: string;
  caseStudies: EditableCaseStudyItem[];
  advisoryEyebrow: string;
  advisoryTitle: string;
  engagementTiers: EditableEngagementTier[];
  principal: {
    name: string;
    role: string;
    credentials: string;
    bio: string;
    quote: string;
  };
  contactEyebrow: string;
  contactTitle: string;
  contactIntro: string;
  contactEmail: string;
  contactLocations: string;
  contactNdaNote: string;
  contactSubmitLabel: string;
  footerTagline: string;
}

export const DEFAULT_SITE_COPY: SiteCopy = {
  brandName: 'Vespera Physiology',
  headerCta: 'Schedule Briefing',
  heroKicker: 'Applied Human Physiology Advisory · Boston & Zurich',
  heroHeadline: 'Empirical physiology consulting for high-stakes human systems.',
  heroLead:
    'Vespera guides wearable hardware teams, aerospace crew engineers, and metabolic research groups through human study design, biosignal calibration, and regulatory validation.',
  heroPrimaryCta: 'Schedule Discovery Briefing',
  heroSecondaryCta: 'Explore Practice Areas',
  heroCaptionSplit: 'Metabolic gas-exchange validation & synchronized ECG telemetry',
  heroCaptionCentered:
    'Graded metabolic ergometry paired with multi-channel optical PPG and core thermal telemetry.',
  heroMetrics: HERO_METRICS.map((m) => ({...m})),
  capabilitiesEyebrow: 'Advisory Capabilities',
  capabilitiesTitle: 'Physiological systems we model, test, and validate',
  capabilitiesIntro:
    'Every engagement is scoped around measurable physiological endpoints rather than generic wellness heuristics.',
  capabilities: CAPABILITIES.map((c) => ({...c})),
  calibrationEyebrow: 'Interactive Study Modeler',
  calibrationTitle: 'Thermal Drift & VO₂ Calibration Curve',
  calibrationIntro:
    'Adjust chamber ambient temperature and heat-acclimation exposure to inspect how Vespera separates cardiovascular drift from true metabolic oxygen kinetics.',
  caseStudiesEyebrow: 'Empirical Proof',
  caseStudiesTitle: 'Selected validation & protocol engagements',
  caseStudies: CASE_STUDIES.map((s) => ({...s, methodology: [...s.methodology]})),
  advisoryEyebrow: 'Engagement Structure',
  advisoryTitle: 'How teams work with Vespera',
  engagementTiers: ENGAGEMENT_TIERS.map((t) => ({...t, deliverables: [...t.deliverables]})),
  principal: {
    name: PRINCIPAL_PROFILE.name,
    role: PRINCIPAL_PROFILE.role,
    credentials: PRINCIPAL_PROFILE.credentials,
    bio: PRINCIPAL_PROFILE.bio,
    quote: PRINCIPAL_PROFILE.quote,
  },
  contactEyebrow: 'Project Intake',
  contactTitle: 'Request a technical physiology briefing',
  contactIntro:
    'Share your target physiological endpoints, sensor architecture, or study timeline. Dr. Lindqvist reviews all technical briefs directly within two business days.',
  contactEmail: 'Direct Advisory Desk · advisory@vesperaphysiology.org',
  contactLocations: 'Clinical & Chamber Partners · Boston · Zurich · Munich',
  contactNdaNote: 'Mutual NDA available prior to protocol review.',
  contactSubmitLabel: 'Submit Technical Brief',
  footerTagline: 'Applied Human Systems Consulting',
};
