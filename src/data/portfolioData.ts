export interface Project {
  id: string;
  repo: string;
  title: {
    pt: string;
    en: string;
  };
  category: {
    pt: string;
    en: string;
  };
  description: {
    pt: string;
    en: string;
  };
  technologies: string[];
  stars: number;
  forks: number;
  githubUrl: string;
  demoUrl?: string;
}

export interface CareerRole {
  company: string;
  role: {
    pt: string;
    en: string;
  };
  period: {
    pt: string;
    en: string;
  };
  location: string;
  bullets: {
    pt: string[];
    en: string[];
  };
  technologies: string[];
}

export interface CredentialItem {
  id: string;
  name: string;
  issuer: string;
  period: string;
  status: {
    pt: string;
    en: string;
  };
  type: "academic" | "aws";
  verifyUrl?: string;
}

export const portfolioData = {
  personal: {
    name: "Gustavo Yoshizawa",
    fullName: "Gustavo Yoshizawa dos Santos",
    location: "Suzano, São Paulo — Brasil",
    email: "gustavoyoshizawa89@gmail.com",
    linkedin: "https://www.linkedin.com/in/gustavo-yoshizawa-17915619b/",
    github: "https://github.com/gustavoyoshizawa",
    whatsapp:
      "https://wa.me/5511983339019?text=Ol%C3%A1%20Gustavo%2C%20tudo%20bem%3F%20Vim%20pelo%20seu%20portf%C3%B3lio.",
    resumeUrl: "/assets/Gustavo.pdf",
    avatarUrl: "/assets/img/profile.png",
    subtitle: {
      pt: "| engenheiro de dados & ia · cloud & arquitetura",
      en: "| ai & data engineer · cloud & architecture",
    },
    bio: {
      pt: "Estudante de Sistemas de Informação na UMC com foco em Engenharia de Dados, Cloud AWS e Inteligência Artificial. Desenvolvo pipelines ETL/ELT resilientes, modelagem dimensional e integração de dados para soluções analíticas escaláveis.",
      en: "Information Systems student at UMC focusing on Data Engineering, AWS Cloud, and Artificial Intelligence. Building resilient ETL/ELT pipelines, dimensional modeling, and scalable data integration systems.",
    },
    spotify: {
      statusText: {
        pt: "Não estou ouvindo nada agora",
        en: "Not listening to anything right now",
      },
    },
  },
  career: [
    {
      company: "Actmob",
      role: {
        pt: "Estágio em Desenvolvimento Web",
        en: "Web Development Internship",
      },
      period: {
        pt: "Mar 2025 — Mar 2026",
        en: "Mar 2025 — Mar 2026",
      },
      location: "São Paulo, SP",
      bullets: {
        pt: [
          "Desenvolvimento e integração de aplicações com consumo e manipulação de APIs REST e múltiplas fontes de dados heterogêneas.",
          "Implementação de rotinas de higienização, transformação e validação de dados externos, prevenindo inconsistências sistêmicas.",
          "Alinhamento direto de demandas técnicas e funcionais com clientes e stakeholders, definindo escopos de entrega com precisão.",
          "Atuação em metodologia ágil (Scrum) com versionamento via Git e otimização contínua de performance.",
        ],
        en: [
          "Engineered and integrated software services consuming REST APIs and multiple heterogeneous external data sources.",
          "Implemented automated data cleaning, transformation, and validation routines to eliminate pipeline anomalies.",
          "Collaborated directly with technical stakeholders to define project scope, deliverables, and architecture blueprints.",
          "Operated within an agile Scrum environment, enforcing Git branching strategies and performance tuning.",
        ],
      },
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "WordPress",
        "Git",
        "Scrum",
      ],
    },
    {
      company: "Nadir",
      role: {
        pt: "Conferente & Análise de Dados Operacionais",
        en: "Logistics Data Analyst & Checker",
      },
      period: {
        pt: "Out 2021 — Fev 2024",
        en: "Oct 2021 — Feb 2024",
      },
      location: "São Paulo, SP",
      bullets: {
        pt: [
          "Desenvolvimento de scripts Python e rotinas em Excel/Power BI para tratamento, auditoria e conciliação de dados operacionais.",
          "Construção de fluxos de ETL para consolidação de dados dispersos em múltiplos sistemas e arquivos brutos.",
          "Criação e sustentação de painéis no Power BI para acompanhamento de KPIs de conferência, acurácia e produtividade.",
          "Identificação proativa de gargalos e desvios operacionais através de análise exploratória para tomada de decisão.",
        ],
        en: [
          "Engineered Python scripts and automated pipelines to audit, sanitize, and reconcile large-scale operational logistics datasets.",
          "Built end-to-end ETL processes unifying fragmented records across legacy systems and file repositories.",
          "Developed Power BI dashboards monitoring critical KPIs, throughput metrics, and fulfillment accuracy.",
          "Pinpointed systemic anomalies and process bottlenecks through exploratory data analysis to support decisions.",
        ],
      },
      technologies: [
        "Python",
        "SQL",
        "Pandas",
        "Power BI",
        "ETL",
        "Excel",
        "Data Cleaning",
        "KPIs",
        "Logística",
      ],
    },
  ] as CareerRole[],
  credentials: [
    {
      id: "bacharel-si",
      name: "Bacharelado em Sistemas de Informação",
      issuer: "Universidade Mogi das Cruzes (UMC)",
      period: "2022 — 2026",
      status: {
        pt: "Concluído",
        en: "Completed",
      },
      type: "academic",
    },
    {
      id: "aws-ai-practitioner",
      name: "AWS Certified AI Practitioner (AIF-C01)",
      issuer: "Amazon Web Services (AWS)",
      period: "2026 — 2029",
      status: {
        pt: "Certificado",
        en: "Certified",
      },
      type: "aws",
      verifyUrl:
        "https://www.credly.com/badges/0a26c450-69af-4546-a877-663dc4a94d61/linked_in_profile",
    },
    {
      id: "aws-cloud-practitioner",
      name: "AWS Certified Cloud Practitioner (CLF-C02)",
      issuer: "Amazon Web Services (AWS)",
      period: "2026 — 2029",
      status: {
        pt: "Certificado",
        en: "Certified",
      },
      type: "aws",
      verifyUrl:
        "https://www.credly.com/badges/3afe9f27-ed55-4ada-b3e3-70da2b8f2067/linked_in?t=tn1z85",
    },
  ] as CredentialItem[],
  projects: [
    {
      id: "hospital-readmission",
      repo: "hospital-readmission-data-engineering",
      title: {
        pt: "Pipeline de Engenharia de Dados para Readmissão Hospitalar",
        en: "Hospital Readmission Data Pipeline (Medallion Architecture)",
      },
      category: {
        pt: "Engenharia de Dados & AWS",
        en: "Data Engineering & AWS",
      },
      description: {
        pt: "Pipeline de engenharia de dados com Arquitetura Medallion (Bronze, Silver e Gold). Processamento e limpeza de dados clínicos em Python/Pandas, particionamento colunar Parquet em AWS S3, modelagem dimensional e consultas analíticas no AWS Athena.",
        en: "Data engineering pipeline implementing Medallion Architecture (Bronze, Silver, Gold). Sanitization and transformation with Python/Pandas, partitioned Parquet in AWS S3, dimensional modeling, and analytical queries in AWS Athena.",
      },
      technologies: [
        "Python",
        "AWS S3",
        "AWS Athena",
        "Parquet",
        "Medallion",
        "Pandas",
        "SQL",
      ],
      stars: 0,
      forks: 0,
      githubUrl:
        "https://github.com/gustavoyoshizawa/hospital-readmission-data-engineering",
      demoUrl:
        "https://github.com/gustavoyoshizawa/hospital-readmission-data-engineering",
    },
    {
      id: "crm-etl-pipeline",
      repo: "crm-satisfaction-engine",
      title: {
        pt: "Pipeline ETL para Análise de Satisfação de Clientes (CRM)",
        en: "CRM Customer Satisfaction ETL Pipeline",
      },
      category: {
        pt: "ETL & Automação",
        en: "ETL & Automation",
      },
      description: {
        pt: "Pipeline ETL para ingestão automatizada de arquivos, APIs e banco MySQL. Conta com validações de esquemas SQL, transformações com Pandas e SQLAlchemy, conteinerização com Docker e mecanismo de reprocessamento em caso de falha.",
        en: "ETL pipeline for automated data ingestion from files, external APIs, and MySQL. Features SQL schema validations, Pandas/SQLAlchemy transformations, Docker containerization, and retry mechanisms for fault tolerance.",
      },
      technologies: [
        "Python",
        "MySQL",
        "SQLAlchemy",
        "Docker",
        "Pandas",
        "ETL",
        "Retry",
      ],
      stars: 0,
      forks: 0,
      githubUrl: "https://github.com/gustavoyoshizawa/crm-satisfaction-engine",
      demoUrl: "https://github.com/gustavoyoshizawa/crm-satisfaction-engine",
    },
    {
      id: "rag-fastapi",
      repo: "rag-fastapi",
      title: {
        pt: "Aplicação RAG com FastAPI & IA Generativa",
        en: "RAG Application with FastAPI & Generative AI",
      },
      category: {
        pt: "IA Generativa & RAG",
        en: "Generative AI & RAG",
      },
      description: {
        pt: "Sistema de Retrieval-Augmented Generation (RAG) construído com FastAPI e Python para busca semântica, vetorização de documentos e orquestração de respostas contextuais com LLMs.",
        en: "Retrieval-Augmented Generation (RAG) application developed with FastAPI and Python for semantic document search, vector embeddings, and contextualized LLM querying.",
      },
      technologies: [
        "Python",
        "FastAPI",
        "GenAI",
        "RAG",
        "Embeddings",
        "Vector Search",
      ],
      stars: 0,
      forks: 0,
      githubUrl: "https://github.com/gustavoyoshizawa/rag-fastapi",
      demoUrl: "https://github.com/gustavoyoshizawa/rag-fastapi",
    },
    {
      id: "brasilapi-data-pipeline",
      repo: "brasilapi-data-pipeline",
      title: {
        pt: "Pipeline de Dados com BrasilAPI",
        en: "BrasilAPI Data Ingestion Pipeline",
      },
      category: {
        pt: "Engenharia de Dados",
        en: "Data Engineering",
      },
      description: {
        pt: "Pipeline automatizado de ingestão e processamento de dados públicos brasileiros (CEPs, bancos, CNPJs) via BrasilAPI, com transformações em Python, validação de esquemas e persistência colunar.",
        en: "Automated pipeline ingesting and processing public Brazilian datasets (zip codes, banks, registries) via BrasilAPI, featuring Python transformations, schema validation, and columnar storage.",
      },
      technologies: [
        "Python",
        "REST APIs",
        "Data Pipeline",
        "Pandas",
        "ETL",
        "SQL",
      ],
      stars: 0,
      forks: 0,
      githubUrl: "https://github.com/gustavoyoshizawa/brasilapi-data-pipeline",
      demoUrl: "https://github.com/gustavoyoshizawa/brasilapi-data-pipeline",
    },
    {
      id: "analise-seguro-auto",
      repo: "analise-carteira-seguro-auto",
      title: {
        pt: "Análise Exploratória & Risco de Carteira de Seguro Auto",
        en: "Auto Insurance Portfolio Analytics & Risk Modeling",
      },
      category: {
        pt: "Análise de Dados & Python",
        en: "Data Analytics & Python",
      },
      description: {
        pt: "Análise exploratória e modelagem de perfil para carteira de seguros automotivos utilizando Python e Pandas para identificação de sinistralidade, padrões de sinistros e comportamento de segurados.",
        en: "Exploratory data analysis and risk profiling for automotive insurance portfolios using Python and Pandas to analyze claims, loss ratios, and policyholder metrics.",
      },
      technologies: [
        "Python",
        "Pandas",
        "Data Analytics",
        "Jupyter",
        "Estatística",
      ],
      stars: 0,
      forks: 0,
      githubUrl:
        "https://github.com/gustavoyoshizawa/analise-carteira-seguro-auto",
      demoUrl:
        "https://github.com/gustavoyoshizawa/analise-carteira-seguro-auto",
    },
  ] as Project[],
  translations: {
    pt: {
      nav: {
        home: "INÍCIO",
        career: "CARREIRA",
        certifications: "CERTIFICAÇÕES",
        projects: "PROJETOS",
        themeToggle: "Alternar tema claro/escuro",
        langToggle: "Alternar idioma",
      },
      hero: {
        badgeEmail: "[EMAIL]",
        badgeLinkedin: "[LINKEDIN]",
        badgeGithub: "[GITHUB]",
        badgeResume: "[CURRÍCULO]",
        listeningStatus: "Não estou ouvindo nada agora",
        replayName: "Repetir animação do título",
      },
      career: {
        title: "Carreira",
        subtitle: "Onde trabalhei",
        techStack: "Tecnologias:",
      },
      certifications: {
        title: "Certificações & Formação",
        subtitle: "Credenciais e graduação acadêmica",
        verifyButton: "Verificar ↗",
      },
      projects: {
        title: "Projetos",
        subtitle: "Trabalhos e soluções em dados e software",
        searchLabel: "Buscar projetos",
        searchPlaceholder:
          "Buscar por nome, tecnologia ou tags (ex: AWS, Python, SQL)...",
        clearSearch: "[LIMPAR]",
        noResults: "Nenhum projeto encontrado para os termos pesquisados.",
        stars: "estrelas",
        forks: "forks",
        viewCode: "Código ↗",
      },
      footer: {
        rights: "Todos os direitos reservados.",
      },
    },
    en: {
      nav: {
        home: "HOME",
        career: "CAREER",
        certifications: "CERTIFICATIONS",
        projects: "PROJECTS",
        themeToggle: "Toggle dark/light theme",
        langToggle: "Toggle language",
      },
      hero: {
        badgeEmail: "[EMAIL]",
        badgeLinkedin: "[LINKEDIN]",
        badgeGithub: "[GITHUB]",
        badgeResume: "[RESUME]",
        listeningStatus: "Not listening to anything right now",
        replayName: "Replay title animation",
      },
      career: {
        title: "Career",
        subtitle: "Where I've worked",
        techStack: "Technologies:",
      },
      certifications: {
        title: "Certifications & Education",
        subtitle: "Credentials and academic degree",
        verifyButton: "Verify ↗",
      },
      projects: {
        title: "Projects",
        subtitle: "Data and software engineering work",
        searchLabel: "Search projects",
        searchPlaceholder:
          "Search by title, technology, or tags (e.g. AWS, Python, SQL)...",
        clearSearch: "[CLEAR]",
        noResults: "No projects found matching your search.",
        stars: "stars",
        forks: "forks",
        viewCode: "Code ↗",
      },
      footer: {
        rights: "All rights reserved.",
      },
    },
  },
};
