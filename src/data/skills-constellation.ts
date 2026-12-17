export interface SkillCategory {
  name: string;
  color: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  { name: "Programming Languages", color: "#8B5CF6", skills: ["Python", "Java", "JavaScript", "C", "SQL", "TypeScript", "Shell"] },
  { name: "Frontend Development", color: "#5EEAD4", skills: ["React", "Next.js", "React Three Fiber", "Three.js", "Tailwind CSS", "HTML", "CSS"] },
  { name: "Backend & Systems", color: "#60A5FA", skills: ["Spring Boot", "FastAPI", "Node.js", "REST APIs", "Spring Cloud", "Kafka", "Eureka"] },
  { name: "Artificial Intelligence", color: "#A855F7", skills: ["Machine Learning", "Deep Learning", "Computer Vision", "MobileNetV3", "LSTM", "Self-Attention"] },
  { name: "Databases & Storage", color: "#34D399", skills: ["PostgreSQL", "Prisma ORM", "Redis", "SQL Relational Databases"] },
  { name: "Cloud & DevOps", color: "#F472B6", skills: ["Docker", "Production Deployment", "Microservices", "Stripe API"] },
  { name: "Data Analytics & Vis", color: "#FBBF24", skills: ["Power BI", "Tableau", "Data Visualization", "Pandas", "NumPy", "Jupyter Notebook"] },
];
