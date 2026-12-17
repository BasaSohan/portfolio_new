export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  badge: string;
  overview: string;
  problem: string;
  objectives: string[];
  role: string[];
  architecture: string;
  techStack: { category: string; items: string[] }[];
  workflow: string[];
  features: string[];
  challenges: string[];
  solutions: string[];
  results: string[];
  githubUrl: string;
  demoUrl?: string;
  coverGradient: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "maven-asd-detection",
    title: "ASD Detection Model (MAVEN)",
    subtitle: "Motion-Aware Visual Evaluation Network for Early Autism Screening",
    tag: "AI & Deep Learning",
    badge: "96% Validation Accuracy",
    overview: "MAVEN is a deep learning computer vision pipeline designed to assist clinicians in the early screening of Autism Spectrum Disorder (ASD) from raw MP4 toddler behavioral video feeds. By combining spatiotemporal feature extraction with sequence modeling, the model identifies subtle micro-behaviors associated with neurodivergence.",
    problem: "Traditional clinical diagnostic pipelines for ASD suffer from long waiting lists, subjective behavioral observation, and high barriers to early screening during critical developmental windows (12–36 months). Clinicians lack automated quantitative tools to flag risk indicators from video data reliably.",
    objectives: [
      "Achieve ≥95% classification accuracy on standardized behavioral video datasets",
      "Minimize false negatives in early developmental screening indicators",
      "Build a lightweight spatiotemporal backbone suitable for edge or server-side inference",
      "Provide attention weight visualization for clinical interpretability"
    ],
    role: [
      "Lead AI/ML Engineer responsible for model architecture design and training pipelines",
      "Implemented MobileNetV3-Small feature extractor coupled with Bidirectional LSTM layers",
      "Tuned self-attention pooling mechanisms to emphasize salient facial and postural keyframes",
      "Evaluated model performance via AUC-ROC, precision-recall curves, and cross-validation"
    ],
    architecture: "The inference pipeline ingests variable-length MP4 video files, uniformly samples fixed-interval frame sequences, extracts spatial feature tensors via MobileNetV3-Small, processes temporal dependencies through stacked Bi-LSTM layers with self-attention weights, and outputs a calibrated binary risk score.",
    techStack: [
      { category: "Deep Learning", items: ["PyTorch", "Torchvision", "MobileNetV3", "Bi-LSTM", "Self-Attention"] },
      { category: "Data & Vision", items: ["OpenCV", "NumPy", "Pandas", "Scikit-Learn"] },
      { category: "Evaluation", items: ["ROC-AUC", "Matplotlib", "Seaborn"] }
    ],
    workflow: [
      "1. Video Ingestion & Resampling: Normalize incoming MP4 files to 30fps and 224x224 resolution tensors.",
      "2. Spatial Feature Extraction: Pass frame batches through pretrained MobileNetV3-Small convolutional backbone.",
      "3. Temporal Modeling: Sequence frame-level embeddings into Bidirectional LSTM cells to capture motion dynamics.",
      "4. Attention Weighting: Apply self-attention pooling to highlight frames most indicative of behavioral markers.",
      "5. Classification Head: Fully connected linear layer with sigmoid activation outputting ASD risk probability."
    ],
    features: [
      "Spatiotemporal frame sequence analysis capturing both appearance and motion",
      "Self-attention mechanism providing explainable weight attribution per video segment",
      "Optimized lightweight parameter footprint for rapid batch inference",
      "Robust evaluation logging tracking epoch loss, validation accuracy, and ROC metrics"
    ],
    challenges: [
      "High variance in video lighting, camera angles, and subject movement in unconstrained home videos",
      "Mitigating overfitting on limited pediatric behavioral datasets",
      "Balancing temporal context length with GPU memory constraints during sequence backpropagation"
    ],
    solutions: [
      "Implemented aggressive spatial data augmentation (random crops, color jitter, temporal subsampling)",
      "Introduced dropout regularization (p=0.4) and weight decay in recurrent layers",
      "Utilized mixed-precision training (FP16) to optimize batch sizes and stabilize gradient descent"
    ],
    results: [
      "Achieved 96.0% validation accuracy on held-out test splits",
      "Delivered an exceptional 0.9953 AUC-ROC score indicating robust class separation",
      "Successfully open-sourced repository with modular training and evaluation scripts"
    ],
    githubUrl: "https://github.com/BasaSohan/-MAVEN-Motion-Aware-Visual-Evaluation-Network",
    coverGradient: "from-purple-600/30 via-indigo-600/20 to-cyan-500/20"
  },
  {
    id: "nexus-saas-platform",
    title: "Nexus SaaS Platform",
    subtitle: "Production-Grade Multi-Tenant B2B Cloud Application",
    tag: "Full-Stack Architecture",
    badge: "Enterprise Ready",
    overview: "Nexus is a full-featured, production-grade multi-tenant SaaS platform built to handle enterprise organization management, role-based access control (RBAC), Stripe subscription billing, and real-time operational analytics.",
    problem: "Modern B2B SaaS applications require complex foundational infrastructure—secure multi-tenancy, webhook-driven billing reconciliation, and granular permission systems—before shipping core business logic.",
    objectives: [
      "Implement robust database-level tenant isolation and secure JWT authentication",
      "Integrate automated Stripe webhook listeners for subscription lifecycle management",
      "Build a real-time analytics dashboard with sub-second query performance",
      "Design an intuitive administrative RBAC matrix for enterprise teams"
    ],
    role: [
      "Full-Stack Architect designing the Next.js frontend and Node.js/PostgreSQL backend",
      "Configured secure multi-tenant schema with PostgreSQL Row Level Security (RLS)",
      "Implemented Stripe Checkout and billing webhook synchronization service",
      "Optimized Redis caching layers for high-throughput API endpoints"
    ],
    architecture: "Client requests hit a Next.js App Router frontend communicating with a modular Node.js REST API protected by JWT middleware. Data is persisted in PostgreSQL with Redis handling session stores, rate limiting, and ephemeral analytics caches.",
    techStack: [
      { category: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
      { category: "Backend", items: ["Node.js", "Express", "REST API", "JWT Auth", "Stripe API"] },
      { category: "Database & Cache", items: ["PostgreSQL", "Prisma ORM", "Redis"] }
    ],
    workflow: [
      "1. Onboarding & Provisioning: Organization signup triggers tenant database schema initialization.",
      "2. Authentication & Authorization: JWT tokens embed tenant ID and permission claims verified at API gateway.",
      "3. Billing Lifecycle: Stripe Checkout sessions emit webhooks processed by secure backend event handlers.",
      "4. Analytics Aggregation: Redis counters track real-time API usage and active session telemetry."
    ],
    features: [
      "Multi-tenant organization workspace switching and member invitation flows",
      "Granular Role-Based Access Control (Owner, Admin, Member, Viewer)",
      "Automated Stripe subscription tier upgrades, downgrades, and invoice past-due handling",
      "Real-time operational charts and usage metrics visualization"
    ],
    challenges: [
      "Preventing cross-tenant data leaks in shared-database multi-tenant architectures",
      "Handling out-of-order Stripe webhook events during concurrent subscription modifications",
      "Maintaining low latency on aggregate analytics queries across large tenant datasets"
    ],
    solutions: [
      "Enforced strict tenant scoping in all Prisma ORM queries and PostgreSQL RLS policies",
      "Implemented idempotency keys and event deduplication queues for Stripe webhooks",
      "Cached frequent aggregation metrics in Redis with automated cache invalidation triggers"
    ],
    results: [
      "Successfully delivered a fully secure, scalable SaaS boilerplate with zero known tenancy leaks",
      "Achieved sub-50ms API response times on cached dashboard analytics endpoints",
      "Maintained 100% test coverage on critical billing and authentication state machines"
    ],
    githubUrl: "https://github.com/BasaSohan/nexus-saas",
    coverGradient: "from-blue-600/30 via-indigo-600/20 to-purple-600/20"
  },
  {
    id: "ecommerce-microservices",
    title: "E-Commerce Microservices",
    subtitle: "Distributed Enterprise E-Commerce Platform with Spring Cloud & Kafka",
    tag: "Distributed Systems",
    badge: "7 Microservices",
    overview: "A fault-tolerant, event-driven e-commerce backend composed of 7 independent microservices orchestrated via Spring Cloud Netflix Eureka, API Gateway, Apache Kafka event streaming, and resilient circuit breakers.",
    problem: "Monolithic e-commerce applications experience scaling bottlenecks, tight coupling during deployments, and cascading failures when high-traffic services (like inventory or payment processing) experience degradation.",
    objectives: [
      "Decompose monolith into 7 domain-driven microservices (Order, Payment, Inventory, Product, Notification, API Gateway, Service Registry)",
      "Implement asynchronous event-driven messaging with Apache Kafka for decoupled order processing",
      "Ensure high availability and fault tolerance using Resilience4j circuit breakers and load balancing",
      "Centralize configuration management and service discovery across dynamic cluster nodes"
    ],
    role: [
      "Backend Systems Engineer designing service boundaries and inter-service communication protocols",
      "Configured Spring Cloud Gateway for dynamic routing, rate limiting, and security filtering",
      "Implemented Kafka producer/consumer topics for event-driven order fulfillment workflows",
      "Integrated Resilience4j circuit breakers to gracefully handle downstream service outages"
    ],
    architecture: "Clients access services exclusively through Spring Cloud API Gateway. Eureka handles service discovery. Inter-service HTTP calls use Feign clients with fallback methods, while asynchronous event choreography is managed through Kafka message brokers.",
    techStack: [
      { category: "Core & Framework", items: ["Java", "Spring Boot", "Spring Cloud", "Spring Data JPA"] },
      { category: "Messaging & Discovery", items: ["Apache Kafka", "Netflix Eureka", "Spring Cloud Gateway"] },
      { category: "Resiliency & Data", items: ["Resilience4j", "PostgreSQL", "Redis", "Docker"] }
    ],
    workflow: [
      "1. Request Routing: Client API calls pass through Spring Cloud Gateway for authentication and routing.",
      "2. Order Placement: Order Service creates pending order and publishes 'OrderCreatedEvent' to Kafka topic.",
      "3. Inventory Deduction: Inventory Service consumes event, verifies stock, and reserves items.",
      "4. Payment Processing: Payment Service processes transaction and emits confirmation event.",
      "5. Notification Dispatch: Notification Service sends confirmation email to customer."
    ],
    features: [
      "Decoupled event-driven architecture preventing cascading database locks",
      "Dynamic service registration and discovery with Netflix Eureka",
      "Automatic failover and circuit breaker protection via Resilience4j",
      "Centralized configuration server supporting dynamic property refreshes"
    ],
    challenges: [
      "Managing distributed transactions and eventual consistency across independent service databases",
      "Debugging asynchronous message failures and tracking event lineage across Kafka topics",
      "Preventing cascading service timeouts during peak load spikes"
    ],
    solutions: [
      "Applied the Outbox pattern and compensating transactions for robust saga workflow management",
      "Configured centralized correlation IDs passed across HTTP headers and Kafka message metadata",
      "Implemented fallback handlers and bulkhead isolation in Resilience4j circuit breakers"
    ],
    results: [
      "Successfully built and tested a resilient 7-service distributed cluster running in Docker containers",
      "Eliminated single points of failure in checkout and inventory pipelines",
      "Demonstrated mastery of enterprise Java microservice patterns and asynchronous messaging"
    ],
    githubUrl: "https://github.com/BasaSohan/week11-ecommerce-microservices",
    coverGradient: "from-cyan-500/30 via-blue-600/20 to-indigo-600/20"
  }
];
