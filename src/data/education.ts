export interface Education {
  school: string;
  url?: string;
  logo?: string;
  logoFull?: boolean;
  degree: string;
  detail?: string;
  start: string;
  end: string;
}

export const education: Education[] = [
  {
    school: 'Georgia Institute of Technology',
    logo: '/logos/gatech.png',
    logoFull: true,
    url: 'https://omscs.gatech.edu',
    degree: 'M.S. Computer Science',
    detail: 'Part-time, online',
    start: '2027',
    end: '2029 (expected)',
  },
  {
    school: 'McMaster University',
    logo: '/logos/mcmaster.png',
    url: 'https://www.mcmaster.ca',
    degree: 'B.Eng. Electrical Engineering',
    detail: 'GPA 3.7 / 4.0',
    start: '2020',
    end: '2025',
  },
];

export interface Certification {
  name: string;
  year: string;
  /** Public verification page (e.g. the Credly badge). */
  url?: string;
  /** Where the link goes, shown next to the name. */
  issuer?: string;
}

export const certifications: Certification[] = [
  {
    name: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
    year: '2026',
    url: 'https://www.credly.com/badges/94c3e926-a5b0-4572-b3c6-18513f42f3e4/public_url',
    issuer: 'Credly',
  },
];
