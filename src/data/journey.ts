type Journey = {
  title: string;
  roles: {
    position: string;
    /** As on the résumé, e.g. "May 2021 – July 2026". */
    period: string;
    /** The job in one sentence. */
    summary: string;
    /** A few short points, not a résumé. */
    points?: string[];
    /** The main tools, comma separated. */
    stack?: string;
  }[];
};

export const journeyList: Journey[] = [
  {
    title: 'Zensar Technologies',
    roles: [
      {
        position: 'Senior Lead of Engineering',
        period: 'July 2026 – present',
        summary: 'Helping teams work well with coding agents, and setting up a Center of Excellence.',
      },
    ],
  },
  {
    title: 'Sedin Technologies',
    roles: [
      {
        position: 'Senior Technical Consultant',
        period: 'May 2021 – July 2026',
        summary: 'Led full-stack modernization for aviation, analytics, healthcare and enterprise SaaS.',
        points: [
          'Platform migrations and microservices',
          'Performance, CI/CD and reusable component systems',
          'Healthcare data: FHIR integrations, secure pipelines, document processing',
        ],
        stack: 'Rails, Django, NestJS, Spring Boot, React, Angular',
      },
    ],
  },
  {
    title: 'Mindfire Solutions',
    roles: [
      {
        position: 'Software Engineer',
        period: 'April 2019 – May 2021',
        summary: 'Built real-time influencer analytics for theAmplify.',
        points: ['Dashboards, NLP tools and anomaly detection', 'Moved legacy Rails and React apps to TypeScript'],
        stack: 'Ruby, Python, React, Google AutoML',
      },
    ],
  },
];
