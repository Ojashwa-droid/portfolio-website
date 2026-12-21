export interface ProjectLink {
  label: string;
  href: string;
}

export interface ArchitectureStage {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  whatIBuilt: string;
  how: string[];
  whyItMatters: string;
  stack: string[];
  diagramUrl: string;
  diagramWidth: number;
  diagramHeight: number;
  diagramAlt: string;
  diagramCaption: string;
  links: ProjectLink[];
  caseStudy: {
    problem: string;
    architecture: ArchitectureStage[];
    keyDecisions: string[];
    hardProblem: string;
    improveNext: string;
  };
}

export interface StackCategory {
  index: string;
  category: string;
  items: string[];
}

export interface WritingPost {
  id: string;
  platform: string;
  title: string;
  description: string;
  articleUrl: string;
  date: string;
  readTime: string;
  tags: string[];
  coverImage: string;
  coverWidth: number;
  coverHeight: number;
  coverAlt: string;
}

export const PROFILE = {
  name: 'Ojashwa Tripathi',
  shortMark: 'OT',
  role: 'Backend and GenAI engineer | Java, Spring Boot, Spring AI',
  valueStatement:
    'I build clean, tested backend services with Java, Spring Boot, and REST APIs, and ship live GenAI applications and agentic RAG pipelines. I use AI tools like GitHub Copilot, Gemini, and Claude to code, debug, and ship faster.',
  availability: 'Open to 2027 graduate roles | Delhi NCR',
  location: 'Delhi NCR, India',
  email: 'ojashwatiwari2038@gmail.com',
  githubUrl: 'https://github.com/Ojashwa-droid',
  linkedinUrl: 'https://linkedin.com/in/ojashwa-tripathi',
  leetcodeUrl: 'https://leetcode.com/Plasma-123',
  liveProjectUrl: 'https://omnisearch.ojashwa.me/',
  resumePath: '/Ojashwa_Tripathi_Resume.pdf',
  profileImageUrl: '/images/profile-photo.png',
  profileImageAlt: 'Portrait of Ojashwa Tripathi, final-year B.Tech Computer Science student',
} as const;

export const NAV_ITEMS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Writing', href: '#writing' },
  { label: 'Contact', href: '#contact' },
] as const;

export const PROOF_STRIP = [
  '9.24 CGPA',
  '450+ DSA problems',
  'LeetCode peak 1651',
  '3 shipped projects',
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'omnisearch',
    index: '[01]',
    title: 'OmniSearch',
    summary: 'Multimodal research engine that streams cited AI answers over SSE.',
    whatIBuilt:
      'I built a reactive backend service with Spring Boot and WebFlux that accepts images, documents, and audio and streams cited answers.',
    how: [
      'Supported 3 input types (images, documents, audio) with progressive Server-Sent Events (SSE) streaming.',
      'Capped multipart uploads at 40 MB and ran blocking file parsing on a bounded 3-thread executor with a 30s timeout.',
      'Orchestrated up to 3 concurrent web queries per turn, deduplicated to 10 source cards, and capped context at 50,000 characters.',
    ],
    whyItMatters:
      'Prevents slow or large files from exhausting request threads and keeps synthesized answers grounded in deduplicated web sources.',
    stack: [
      'Java',
      'Spring Boot',
      'Spring WebFlux',
      'Spring AI',
      'Gemini',
      'Apache Tika',
      'Groq Whisper',
    ],
    diagramUrl: '/images/omnisearch-architecture.svg',
    diagramWidth: 2263,
    diagramHeight: 1439,
    diagramAlt:
      'OmniSearch architecture diagram showing Browser UI, OmnisearchController, MultimodalAttachmentService, Groq transcription, SearchQueryPlanner, OmnisearchOrchestrator, Tavily, and ResponseGenerationAgent',
    diagramCaption:
      'OmniSearch reactive pipeline: multimodal ingestion, bounded parsing, concurrent Tavily search, and Gemini SSE response generation.',
    links: [
      { label: 'Live', href: 'https://omnisearch.ojashwa.me/' },
      { label: 'GitHub', href: 'https://github.com/Ojashwa-droid/OmniSearch' },
      {
        label: 'Read the write-up',
        href: 'https://medium.com/@ojashwatiwari2038/building-omnisearch-a-multimodal-research-engine-on-spring-boot-and-webflux-3a50bc52e2fa',
      },
    ],
    caseStudy: {
      problem:
        'A question may start with an image, PDF, or voice note, but researching it often means switching between tools. Large files and oversized context can also slow the answer or strain server resources.',
      architecture: [
        {
          step: '01',
          title: 'Reactive Ingestion',
          detail: 'Spring WebFlux endpoint accepts text and multipart uploads up to 40 MB.',
        },
        {
          step: '02',
          title: 'Bounded Parsing',
          detail:
            'Apache Tika document parsing and Groq Whisper audio transcription run on a bounded 3-thread executor with a 30s timeout.',
        },
        {
          step: '03',
          title: 'Concurrent Web Search',
          detail:
            'Runs up to 3 concurrent queries per turn, deduplicates to 10 source cards, and caps context at 50,000 characters.',
        },
        {
          step: '04',
          title: 'SSE Synthesis',
          detail: 'Spring AI and Gemini stream cited answers progressively over SSE.',
        },
      ],
      keyDecisions: [
        'Isolated blocking Tika and Whisper work from WebFlux event-loop threads.',
        'Enforced a 50,000-character context cap before calling Gemini.',
      ],
      hardProblem:
        'Slow or malformed multipart uploads could tie up parsing threads. Running parsing on a 3-thread bounded executor with a 30s timeout prevents resource exhaustion.',
      improveNext: 'Add automated integration tests for timeout and partial-stream failure paths.',
    },
  },
  {
    id: 'campuscode',
    index: '[02]',
    title: 'CampusCode',
    summary: 'Automated repository auditing and cited codebase Q&A service.',
    whatIBuilt:
      'I built an asynchronous auditing and Q&A backend that evaluates repositories across 6 engineering dimensions and validates citations.',
    how: [
      'Built cited repository Q&A across 14 REST and SSE endpoints that validate evidence IDs against stored metadata, backed by 39 automated tests.',
      'Automated code audits across 6 engineering dimensions using an async pipeline, knowledge graphs (Cognee), and Gemini.',
      'Enforced a 40,000-token budget, top-k=8 deduplication, and deterministic dataset canonicalization in PostgreSQL.',
    ],
    whyItMatters:
      'Eliminates context overflow and redundant repository indexing while ensuring every Q&A citation maps to stored metadata.',
    stack: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'PostgreSQL',
      'Spring AI',
      'Cognee',
      'Docker',
    ],
    diagramUrl: '/images/campuscode-architecture.svg',
    diagramWidth: 1750,
    diagramHeight: 989,
    diagramAlt:
      'CampusCode architecture diagram showing the asynchronous repository audit pipeline with Spring Boot API, Cognee knowledge graph, Gemini evaluation, and PostgreSQL storage',
    diagramCaption:
      'CampusCode asynchronous audit pipeline and evidence-backed Q&A flow across Spring Boot, Cognee, Gemini, and PostgreSQL.',
    links: [
      { label: 'GitHub', href: 'https://github.com/Ojashwa-droid/campus-code-backend' },
      {
        label: 'Read the write-up',
        href: 'https://medium.com/@ojashwatiwari2038/from-github-url-to-evidence-backed-report-building-campuscode-on-spring-boot-33ccbd98d18b',
      },
    ],
    caseStudy: {
      problem:
        'Repository audits are hard to trust when findings cannot be traced back to relevant code. Large repositories also risk duplicated indexing and context overflow during analysis.',
      architecture: [
        {
          step: '01',
          title: 'Canonical Storage',
          detail:
            'Deterministic dataset canonicalization in PostgreSQL via Spring Data JPA and Hibernate.',
        },
        {
          step: '02',
          title: 'Async Audit Pipeline',
          detail:
            'Cognee knowledge graphs and Gemini evaluate architecture, reliability, and security across 6 dimensions.',
        },
        {
          step: '03',
          title: 'Budgeted Retrieval',
          detail: 'Applies top-k=8 deduplication and a strict 40,000-token budget.',
        },
        {
          step: '04',
          title: 'Verified Endpoints',
          detail:
            '14 REST/SSE endpoints validate evidence IDs against stored metadata, verified with 39 automated tests.',
        },
      ],
      keyDecisions: [
        'Canonicalized repository datasets in PostgreSQL before indexing to avoid duplicate runs.',
        'Validated returned evidence IDs against stored metadata in API responses.',
      ],
      hardProblem:
        'Preventing context overflow on multi-file queries. Enforcing top-k=8 deduplication with a 40,000-token cap keeps prompts bounded.',
      improveNext: 'Expose per-dimension audit diffs across repository commits.',
    },
  },
  {
    id: 'agentic-rag',
    index: '[03]',
    title: 'Agentic RAG Engine',
    summary: 'Containerized local document Q&A with multi-agent verification and PII masking.',
    whatIBuilt:
      'I architected a containerized multi-agent RAG pipeline running a local 3B-parameter model with pre-retrieval stages and PII filtering.',
    how: [
      'Reduced hallucinations using iterative evaluator agents and a local 3B-parameter model (Llama 3.2 via Ollama) that verifies answers before return.',
      'Added 2 pre-retrieval stages (query compression and translation) ahead of Qdrant vector search for cross-language retrieval.',
      'Protected sensitive data with a deterministic filter that masks PII prior to model inference.',
    ],
    whyItMatters:
      'Keeps sensitive documents local, masks PII before inference, and catches unsupported answers before returning them to the user.',
    stack: ['Java', 'Spring AI', 'Docker', 'Ollama', 'Qdrant', 'Llama 3.2'],
    diagramUrl: '/images/agentic-rag-architecture.svg',
    diagramWidth: 1748,
    diagramHeight: 929,
    diagramAlt:
      'Agentic RAG Engine architecture diagram showing document ingestion, Qdrant vector index, pre-retrieval stages, PII masking, local Ollama Llama 3.2 generation, and iterative evaluator verification',
    diagramCaption:
      'Agentic RAG Engine: document ingestion into Qdrant, pre-retrieval conditioning, PII filtering, and iterative local evaluation.',
    links: [{ label: 'GitHub', href: 'https://github.com/Ojashwa-droid/Agentic-RAG-System' }],
    caseStudy: {
      problem:
        'Local document Q&A can miss relevant evidence when a question and its source use different wording or languages. Sensitive text also needs protection before it reaches the model.',
      architecture: [
        {
          step: '01',
          title: 'Pre-Retrieval',
          detail: '2 stages (query compression and translation) prepare cross-language queries.',
        },
        {
          step: '02',
          title: 'Vector Search',
          detail: 'Retrieves relevant document chunks from Qdrant.',
        },
        {
          step: '03',
          title: 'PII Masking',
          detail: 'Deterministic filter masks sensitive PII prior to model inference.',
        },
        {
          step: '04',
          title: 'Evaluator Loop',
          detail:
            'Local 3B Llama 3.2 model (Ollama) generates answers and iterative evaluator agents verify grounding.',
        },
      ],
      keyDecisions: [
        'Used a deterministic PII filter instead of relying on prompt instructions alone.',
        'Added query compression and translation before vector lookup.',
      ],
      hardProblem:
        'Improving answer reliability on a 3B local model. Adding iterative evaluator agents verifies answers against retrieved chunks before return.',
      improveNext:
        'Benchmark retrieval latency and evaluator pass rates across larger document sets.',
    },
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    index: '01',
    category: 'Languages',
    items: ['Java', 'SQL'],
  },
  {
    index: '02',
    category: 'Backend',
    items: [
      'Spring Boot',
      'Spring WebFlux',
      'Spring Security',
      'Spring Data JPA',
      'Hibernate',
      'REST APIs',
      'Maven',
      'Postman',
    ],
  },
  {
    index: '03',
    category: 'Databases',
    items: ['MySQL', 'Qdrant', 'PostgreSQL'],
  },
  {
    index: '04',
    category: 'AI and workflows',
    items: [
      'Spring AI',
      'Agentic RAG',
      'LLM APIs (Gemini, Groq)',
      'Prompt Engineering',
      'Ollama',
      'Cognee',
    ],
  },
  {
    index: '05',
    category: 'Tools and cloud',
    items: ['Git/GitHub', 'Docker', 'Kubernetes', 'Linux', 'Microsoft Azure'],
  },
  {
    index: '06',
    category: 'Core CS',
    items: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

export const COMPETITIVE_PROGRAMMING = {
  summary: 'LeetCode peak rating 1651, with 450+ Data Structures and Algorithms problems solved.',
  profileUrl: 'https://leetcode.com/Plasma-123',
} as const;

export const WRITING_POSTS: WritingPost[] = [
  {
    id: 'campuscode-medium',
    platform: 'Medium',
    title: 'From GitHub URL to Evidence-Backed Report: Building CampusCode on Spring Boot',
    description:
      'An async Spring Boot pipeline, a knowledge graph and a typed output firewall that keep a small local model honest.',
    articleUrl:
      'https://medium.com/@ojashwatiwari2038/from-github-url-to-evidence-backed-report-building-campuscode-on-spring-boot-33ccbd98d18b',
    date: 'Dec 20, 2026',
    readTime: '7 min read',
    tags: ['Spring Boot', 'Java', 'Spring AI', 'Cognee', 'Ollama', 'Docker'],
    coverImage: '/images/campuscode-architecture.svg',
    coverWidth: 2188,
    coverHeight: 1236,
    coverAlt:
      'CampusCode architecture diagram showing the asynchronous repository audit pipeline with Spring Boot API, Cognee knowledge graph, Gemini evaluation, and PostgreSQL storage',
  },
  {
    id: 'omnisearch-medium',
    platform: 'Medium',
    title: 'Building OmniSearch: a multimodal research engine on Spring Boot and WebFlux',
    description:
      'A technical write-up covering OmniSearch’s reactive WebFlux pipeline, upload and thread bounds, and production-readiness plan.',
    articleUrl:
      'https://medium.com/@ojashwatiwari2038/building-omnisearch-a-multimodal-research-engine-on-spring-boot-and-webflux-3a50bc52e2fa',
    date: 'Dec 19, 2026',
    readTime: '4 min read',
    tags: ['Spring Boot', 'WebFlux', 'Spring AI', 'Gemini', 'Docker'],
    coverImage: '/images/omnisearch-architecture.svg',
    coverWidth: 2829,
    coverHeight: 1799,
    coverAlt:
      'OmniSearch architecture diagram showing Browser UI, OmnisearchController, MultimodalAttachmentService, Groq transcription, SearchQueryPlanner, OmnisearchOrchestrator, Tavily, and ResponseGenerationAgent',
  },
];

export const ABOUT = {
  text: 'I am a final-year B.Tech Computer Science student at SRM University, Sonipat, graduating in 2027. I like building tested Java and Spring Boot backends, clean REST and SSE APIs, and applied GenAI pipelines that enforce clear resource and data limits. My recent work covers reactive multimodal search in OmniSearch, automated repository auditing in CampusCode, and local multi-agent RAG with PII masking. In my day-to-day workflow, I use GitHub Copilot, Gemini, and Claude to write tests, debug faster, and ship reliable code. I am looking for 2027 graduate backend or applied GenAI engineering roles.',
} as const;

export const EDUCATION = {
  institution: 'SRM University, Sonipat',
  degree: 'B.Tech in Computer Science and Engineering',
  period: '2023 to 2027',
  cgpa: 'CGPA 9.24/10 (Sem 6)',
} as const;
