export const profile = {
  name: 'Uziel Cocolan',
  handle: 'ushieru',
  avatar: 'https://avatars.githubusercontent.com/u/32021976?v=4',
  location: {
    es: 'Jalisco, México',
    en: 'Jalisco, Mexico',
  },
  focus: {
    es: 'Cloud · IA · Software libre',
    en: 'Cloud · AI · Open source',
  },
  sectors: {
    es: 'Banca · Telco',
    en: 'Banking · Telco',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'ushieru',
      url: 'https://github.com/ushieru',
      icon: 'github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'uzielcocolan',
      url: 'https://www.linkedin.com/in/uzielcocolan/',
      icon: 'linkedin',
    },
    {
      id: 'credly',
      label: 'Credly',
      handle: 'uziel-atlai-cocolan-flores',
      url: 'https://www.credly.com/users/uziel-atlai-cocolan-flores',
      icon: 'award',
    },
  ],
}

export const copy = {
  es: {
    nav: {
      projects: 'Proyectos',
      community: 'Comunidad',
    },
    hero: {
      role: 'Technical Consultant en IBM',
      summary:
        'Consultor técnico especializado en arquitecturas cloud e inteligencia artificial. Construyo software libre y organizo GDG Guadalajara.',
      primaryCta: 'Ver proyectos',
      focusLabel: 'Especialización',
      sectorsLabel: 'Sectores',
      locationLabel: 'Ubicación',
      orgLabel: 'Comunidad',
    },
    projects: {
      title: 'Proyectos',
      subtitle: 'Software libre y herramientas diseñadas según las necesidades técnicas de cada producto',
      featuredLabel: 'Destacados',
      archiveLabel: 'Más proyectos',
      repoAction: 'Código',
      specStack: 'Tecnologías',
      specLicense: 'Licencia',
      specOrigin: 'Contexto',
    },
    community: {
      title: 'Trayectoria y comunidad',
      subtitle: 'Consultoría técnica en cloud e IA, software empresarial y comunidades de desarrollo',
      certificationsTitle: 'Certificaciones destacadas',
      certificationsAction: 'Ver todas en Credly',
    },
    footer: {
      linksLabel: 'Perfiles',
      builtWith: 'Guadalajara, México',
    },
  },
  en: {
    nav: {
      projects: 'Projects',
      community: 'Community',
    },
    hero: {
      role: 'Technical Consultant at IBM',
      summary:
        'Technical consultant specialized in cloud architectures and artificial intelligence. I build open-source software and organize GDG Guadalajara.',
      primaryCta: 'View projects',
      focusLabel: 'Focus',
      sectorsLabel: 'Industries',
      locationLabel: 'Location',
      orgLabel: 'Community',
    },
    projects: {
      title: 'Projects',
      subtitle: 'Open-source software and tools shaped by the technical needs of each product',
      featuredLabel: 'Featured',
      archiveLabel: 'More projects',
      repoAction: 'Source',
      specStack: 'Technologies',
      specLicense: 'License',
      specOrigin: 'Context',
    },
    community: {
      title: 'Work and community',
      subtitle: 'Cloud and AI technical consulting, enterprise software, and developer communities',
      certificationsTitle: 'Selected certifications',
      certificationsAction: 'View all on Credly',
    },
    footer: {
      linksLabel: 'Profiles',
      builtWith: 'Guadalajara, Mexico',
    },
  },
}

export const projects = [
  {
    index: '01',
    featured: true,
    name: 'Open Badges Platform',
    repo: 'gdgguadalajara/open-badges-platform',
    url: 'https://github.com/gdgguadalajara/open-badges-platform',
    context: 'GDG Guadalajara',
    license: 'AGPL-3.0',
    highlight: {
      es: 'Estándar Open Badges 2.0 (1EdTech)',
      en: 'Open Badges 2.0 standard (1EdTech)',
    },
    description: {
      es: 'Plataforma soberana para emitir y validar insignias digitales de forma inmutable. Diseñada como monolito optimizado para la nube con bajo consumo de recursos.',
      en: 'Sovereign platform to issue and validate immutable digital badges. Built as a cloud-optimized monolith with low resource overhead.',
    },
    stack: ['Java 21', 'Quarkus', 'Nuxt', 'PostgreSQL'],
  },
  {
    index: '02',
    featured: true,
    name: 'Trading Card Album',
    repo: 'xalixcolabs/trading-card-album',
    url: 'https://github.com/xalixcolabs/trading-card-album',
    context: 'Xalixco Labs',
    license: 'AGPL-3.0',
    highlight: {
      es: 'Frontend embebido en un único binario',
      en: 'Frontend embedded in a single binary',
    },
    description: {
      es: 'Aplicación para coleccionar e intercambiar tarjetas entre asistentes de eventos vía QR. El frontend en Nuxt se compila y se sirve directamente desde el ejecutable de Go.',
      en: 'App for collecting and trading cards between event attendees via QR. The Nuxt frontend is compiled and served directly from the Go executable.',
    },
    stack: ['Go 1.25', 'Fiber v3', 'Nuxt', 'SQLite3'],
  },
  {
    index: '03',
    featured: false,
    name: 'POS',
    repo: 'ushieru/pos',
    url: 'https://github.com/ushieru/pos',
    context: 'GDG Guadalajara',
    license: 'AGPL-3.0',
    description: {
      es: 'Punto de venta open source y cloud-native con despliegue standalone en contenedor y base de datos embebida.',
      en: 'Open-source, cloud-native point of sale with standalone container deployment and embedded database.',
    },
    stack: ['Java', 'Quarkus', 'Vue', 'H2'],
  },
  {
    index: '04',
    featured: false,
    name: 'SQLiREST',
    repo: 'ushieru/SQLiREST',
    url: 'https://github.com/ushieru/SQLiREST',
    context: 'Personal',
    description: {
      es: 'Servidor web inspirado en PostgREST que convierte cualquier base de datos SQLite3 en una API REST extensible con Lua.',
      en: 'PostgREST-inspired web server that turns any SQLite3 database into a REST API extensible with Lua.',
    },
    stack: ['Go', 'SQLite3', 'Lua'],
  },
  {
    index: '05',
    featured: false,
    name: 'Serendipia',
    repo: 'ushieru/serendipia',
    url: 'https://github.com/ushieru/serendipia',
    context: 'Personal',
    description: {
      es: 'Gateway RESTful ligero para descubrimiento de servicios, balanceo de carga y failover entre microservicios.',
      en: 'Lightweight RESTful gateway for microservice discovery, load balancing, and failover.',
    },
    stack: ['Go'],
  },
]

export const affiliations = [
  {
    index: '01',
    name: 'IBM',
    role: {
      es: 'Technical Consultant · Banca y Telco',
      en: 'Technical Consultant · Banking & Telco',
    },
    description: {
      es: 'Consultoría técnica y arquitectura de soluciones en cloud e inteligencia artificial generativa y agéntica para clientes de banca y telecomunicaciones. IBM Academic Ambassador.',
      en: 'Technical consulting and solution architecture in cloud, generative, and agentic AI for banking and telecom clients. IBM Academic Ambassador.',
    },
  },
  {
    index: '02',
    name: 'GDG Guadalajara',
    url: 'https://gdg.community.dev/gdg-guadalajara/',
    role: {
      es: 'Organizador, ponente y mentor',
      en: 'Organizer, speaker, and mentor',
    },
    description: {
      es: 'Organización de DevFest Guadalajara, talleres técnicos, mentoría y desarrollo de herramientas de software libre para la comunidad.',
      en: 'Organizing DevFest Guadalajara, technical workshops, mentoring, and open-source tools for the developer community.',
    },
  },
  {
    index: '03',
    name: 'Xalixco Labs',
    url: 'https://xalixcolabs.com/',
    role: {
      es: 'Software empresarial y software libre',
      en: 'Enterprise & open-source software',
    },
    description: {
      es: 'Desarrollo de software a la medida, infraestructura cloud escalable y aplicaciones móviles de nivel empresarial desde Guadalajara, además de iniciativas de software libre.',
      en: 'Enterprise custom software, scalable cloud-native infrastructure, and mobile applications from Guadalajara, alongside open-source initiatives.',
    },
  },
]

export const certifications = [
  {
    name: 'IBM Generative & Agentic AI Expert - Developer',
    issuer: 'IBM',
    year: '2026',
  },
  {
    name: 'Certified Partner Specialist: Gemini Agent Development',
    issuer: 'Google Cloud',
    year: '2026',
  },
  {
    name: 'Certified Partner Specialist: Gemini Deployment',
    issuer: 'Google Cloud',
    year: '2026',
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'AWS',
    year: '2028',
  },
  {
    name: 'IBM Certified Advocate - Cloud v2',
    issuer: 'IBM',
    year: '2022',
  },
  {
    name: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    year: '2022',
  },
  {
    name: 'Cloud-native Microservices Development with Quarkus (DO378)',
    issuer: 'Red Hat',
    year: '2025',
  },
  {
    name: 'watsonx Assistant Practitioner Advanced',
    issuer: 'IBM',
    year: '2028',
  },
]
