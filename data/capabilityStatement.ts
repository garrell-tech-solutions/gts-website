// The website's copy of the official capability statement. The official version lives in the
// govcon repo at pipeline/capability-statement/statement.toml, and item ids here match that
// file so the two can be compared. Estimated contract values are left off the public page.

export type PastPerformance = {
  id: string
  title: string
  meta: string
  body: string
  // "company" is work contracted through Garrell Tech Solutions LLC. "principal" is the
  // founder's earlier work as another firm's employee, always shown apart and under the disclaimer.
  performedBy: 'company' | 'principal'
}

export const capabilityStatement = {
  legalName: 'Garrell Tech Solutions LLC',
  tagline: 'Product ownership that turns business requirements into working software.',
  overview:
    "Garrell Tech Solutions LLC builds custom software and cloud systems: today for the FBI's N-DEx as a subcontractor to Fusion Technology, and before that, Callpurity's B2B SaaS platform. Its principal brings ten-plus years on defense and federal law-enforcement programs, from AWS GovCloud back ends to embedded tactical software.",
  principalDisclaimer:
    "Principal's program experience was delivered under prior prime contractors, not under contracts held by Garrell Tech Solutions LLC.",

  contact: {
    name: 'Jeremy Garrell',
    title: 'Founder & Principal Engineer',
    location: 'Coral Springs, FL 33065 (Broward County)',
    web: 'garrellts.com',
  },

  stats: [
    { id: 'years', value: '10', suffix: '+', label: "Principal's years in federal software" },
    {
      id: 'federal-customers',
      value: '3',
      label: 'Agencies the principal has supported: FBI · Army · USMC',
    },
    { id: 'modernized', value: '3', label: 'Legacy systems the principal has modernized' },
    {
      id: 'businesses',
      value: '150',
      suffix: '+',
      label: 'Businesses on the Callpurity platform GTS led',
    },
    { id: 'records', value: '1M', suffix: '+', label: 'Phone numbers managed on that platform' },
  ],

  supported: [
    {
      id: 'fbi',
      name: 'Federal Bureau of Investigation',
      logo: '/static/images/delivered-for/fbi.png',
    },
    { id: 'callpurity', name: 'Callpurity', logo: '/static/images/delivered-for/callpurity.png' },
    { id: 'pro-health-partners', name: 'Pro Health Partners' },
  ],

  competencies: [
    { id: 'app-dev', text: 'Custom web & mobile applications' },
    { id: 'cloud', text: 'AWS / GovCloud engineering & migration' },
    { id: 'modernization', text: 'Legacy system modernization' },
    { id: 'pipelines', text: 'Microservices & data pipelines' },
    { id: 'search', text: 'Enterprise search (OpenSearch)' },
    { id: 'edge', text: 'Android & embedded software' },
    { id: 'devsecops', text: 'DevSecOps & CI/CD automation' },
    { id: 'product', text: 'Product ownership & team leadership' },
  ],

  differentiators: [
    {
      id: 'ownership',
      lead: 'Product ownership, end to end:',
      body: 'turns business requirements into shipped software: a B2B SaaS platform from kickoff to production in under 6 months.',
    },
    {
      id: 'risk',
      lead: 'Rehired by the prime:',
      body: 'after two years on FBI N-DEx (2022 to 2024), Fusion Technology brought the principal back in 2025.',
    },
    {
      id: 'cost',
      lead: 'Modernization that retires legacy systems:',
      body: 'the principal moved on-prem ETL to AWS GovCloud and replaced Micro Focus IDOL with OpenSearch across 2 billion records.',
    },
    {
      id: 'senior',
      lead: 'Senior talent, small-business rates:',
      body: 'principal-level delivery without integrator overhead.',
    },
  ],

  pastPerformance: [
    {
      id: 'fbi-cjis',
      title: 'FBI N-DEx',
      meta: 'via Fusion Technology · Jul 2025 to present',
      body: "Contract software engineer, subcontracted to Fusion Technology on the FBI's National Data Exchange (CJIS FAST LESS): 16+ months of continuous application development and cloud engineering.",
      performedBy: 'company',
    },
    {
      id: 'callpurity',
      title: 'Callpurity: B2B SaaS',
      meta: 'Contractor CTO · Nov 2024 to Jun 2026',
      body: 'Led a 7-person team that built a B2B SaaS platform serving 150+ business customers, with 1M+ phone numbers under management across all 50 states.',
      performedBy: 'company',
    },
    {
      id: 'ndex',
      title: 'FBI N-DEx Modernization',
      meta: 'via ManTech / Fusion Technology · Jul 2022 to Nov 2024',
      body: "For the FBI's National Data Exchange: as one of two developers, moved enterprise search from Micro Focus IDOL to OpenSearch in about 18 months, now in production on a cluster of over 2.5 billion records. Developed about 6 AWS microservices in a high-throughput ingest pipeline and migrated on-prem ETL to AWS GovCloud.",
      performedBy: 'principal',
    },
    {
      id: 'picatinny',
      title: 'U.S. Army & USMC, Picatinny Arsenal',
      meta: 'via Decilog and Parsons · 2015 to 2018, 2021 to 2022',
      body: 'Led Android modernization of a mortar fire-control system; delivered fire-control application suites and single-board-computer Linux BSP support for new hardware.',
      performedBy: 'principal',
    },
    {
      id: 'army-rf',
      title: 'U.S. Army RF Systems',
      meta: 'via Booz Allen Hamilton · 2019 to 2021',
      body: 'Developed Android software to interface with and visualize data from an RF detection system.',
      performedBy: 'principal',
    },
  ] satisfies PastPerformance[],

  technologies: [
    {
      id: 'cloud',
      label: 'Cloud (AWS / GovCloud)',
      items: 'Lambda, ECS, SQS, S3, RDS, CDK, CloudFormation',
    },
    { id: 'data', label: 'Data & Search', items: 'OpenSearch, Elasticsearch, PostgreSQL' },
    {
      id: 'applications',
      label: 'Applications',
      items: 'Java, Spring, Python, TypeScript, React, Next.js',
    },
    {
      id: 'mobile-embedded',
      label: 'Mobile & Embedded',
      items: 'Android / AOSP, Kotlin, C, Linux',
    },
    { id: 'delivery', label: 'Delivery', items: 'Docker, GitHub Actions, Bamboo, Gradle, Maven' },
  ],

  companyData: [
    { id: 'legal-entity', label: 'Legal Entity', lines: ['Garrell Tech Solutions LLC'] },
    { id: 'founded', label: 'Founded', lines: ['October 2024'] },
    { id: 'uei', label: 'UEI', lines: ['GG32V7Y6B1A2'] },
    { id: 'cage', label: 'CAGE / NCAGE', lines: ['20E53'] },
    {
      id: 'naics',
      label: 'NAICS Codes',
      lines: [
        '541511 · Custom Computer Programming',
        '541512 · Computer Systems Design',
        '541519 · Other Computer Related Services',
      ],
    },
    { id: 'psc', label: 'PSC Code', lines: ['DA01 · Application Development Support'] },
    {
      id: 'state-local-codes',
      label: 'State & Local Codes',
      lines: ['NIGP 920 · 92040 · 92045', 'Florida 81111500 · 81111508 · 81112200'],
    },
    { id: 'certifications', label: 'Business Size', lines: ['Small business'] },
    {
      id: 'acquisition',
      label: 'Acquisition Options',
      lines: ['Subcontract or teaming partner', 'Small business set-aside'],
    },
    { id: 'delivery', label: 'Delivery Model', lines: ['Remote, all 50 states'] },
  ],
}
