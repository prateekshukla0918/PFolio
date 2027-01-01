export const profile = {
  name: "Prateek Shukla",
  role: "Full-Stack & AI Engineer",
  education:
    "BTech in Computer Science and Artificial Intelligence · Newton School of Technology, Rishihood University · 2024–2028",
  summary:
    "I build full-stack applications and distributed systems. My projects explore how AI agents verify evidence, how deployments recover from failure and how databases prevent double bookings.",
  sih: "https://l1nk.dev/h3waq9r",
  email: "prateek.shukla2024@nst.rishihood.edu.in",
  resume: "/Prateek-Shukla.pdf",
  links: {
    GitHub: "https://github.com/prateekshukla0918",
    LinkedIn: "https://www.linkedin.com/in/prateekshukla0918/",
    CodeChef: "https://www.codechef.com/users/colony_salt_12",
    Codeforces: "https://codeforces.com/profile/Pratking1809",
    LeetCode: "https://leetcode.com/u/PRATEEK_SHUKLA1809/",
  },
};
export const stats = { solved: "400+", leetcode: "1750+", codeforces: "1100+" };
export const awards = [
  {
    title: "Smart India Hackathon 2025",
    detail:
      "National winner. I helped my team build NextStop, a real-time bus tracking and management system with passenger monitoring, digital ticketing, fleet management and route optimization.",
  },
  {
    title: "Badminton",
    detail:
      "Lucknow Regional Champion and national-level player representing KVS.",
  },
  {
    title: "Football",
    detail: "Multiple podium finishes in competitive football tournaments.",
  },
  {
    title: "Competitive programming",
    detail:
      "LeetCode · " +
      stats.leetcode +
      " rating and " +
      stats.solved +
      " problems solved. Codeforces · " +
      stats.codeforces +
      " rating. Personal milestones.",
  },
];
export const skills: Record<string, string> = {
  Programming: "C++ Python JavaScript TypeScript SQL",
  Frontend: "React Next.js React_Native",
  Backend: "Node.js FastAPI Django REST_APIs WebSockets",
  "Databases & messaging": "PostgreSQL MySQL MongoDB Redis RabbitMQ",
  "Cloud & DevOps": "AWS Azure Docker Terraform Nginx CI/CD GitHub_Actions",
  "AI & ML":
    "Generative_AI LangChain TensorFlow Deep_Learning MLLM_Architecture Model_Training",
  "Computer science":
    "Data_Structures_and_Algorithms Computer_Networks Modern_Computer_Architecture Machine_Learning Distributed_Systems",
};
export const usage: Record<string, string> = {
  "C++": "Compiled programs and algorithms",
  Python: "Scripting and data analysis",
  JavaScript: "Interactive web applications",
  TypeScript: "Static typing for JavaScript",
  SQL: "Relational queries",
  React: "Component-based web interfaces",
  "React Native": "Native mobile interfaces",
  "Next.js": "React routing and rendering",
  FastAPI: "Python control plane for scheduling agent workflows",
  "REST APIs": "HTTP interfaces between client and server",
  WebSockets: "Persistent connections for live updates",
  RabbitMQ: "Message queues for asynchronous work",
  Terraform: "Provision resources and detect drift",
  Nginx: "Route traffic between releases",
  "CI/CD": "Automated testing and delivery",
  "GitHub Actions": "Repository workflows and continuous integration",
  "Generative AI": "Model inference with evidence checks",
  "Deep Learning": "Convolutional networks and regularization",
  "MLLM Architecture": "Multimodal language model design",
  "Model Training": "Training loops, gradients and optimization",
  "Machine Learning": "Random forests, boosting and cross-validation",
  "Distributed Systems": "Task scheduling, leases and recovery",
  "Node.js": "Server-side JavaScript",
  Django: "Python web services",
  WebRTC: "Real-time media",
  BullMQ: "Background jobs",
  PostgreSQL: "Relational storage",
  MySQL: "Relational storage",
  MongoDB: "Document storage",
  Redis: "In-memory data",
  pgvector: "Vector search",
  LangChain: "Language model workflows",
  RAG: "Retrieval-augmented generation",
  Whisper: "Transcription",
  Qwen: "Language generation",
  TensorFlow: "Trained CNNs with Adam, dropout and regularization",
  "scikit-learn": "Cross-validated ensemble models",
  AWS: "Configured VPCs",
  Azure: "Cloud services",
  Docker: "Application containers",
  "Data Structures and Algorithms":
    "Implemented graphs, trees and dynamic programming",
  "Modern Computer Architecture":
    "Designed cache controllers and Verilog circuits",
  "Computer Networks": "Configured VLANs, routing and TCP/IP networks",
  Pandas: "Tabular data analysis",
  "GitHub REST API": "Repository metadata",
  "Firebase Authentication": "Account access",
};
export const stops = [
  "Studio entrance",
  "About",
  "Projects",
  "Programming",
  "Infrastructure",
  "Achievements",
  "Sports",
  "Skills",
  "Contact",
  "Panorama",
];
export const themes = ["Luxury", "Cyberpunk", "Engineering", "Midnight"];
export type Settings = {
  theme: number;
  weather: number;
  day: boolean;
  lamp: boolean;
  power: boolean;
  lights: boolean;
};
export const defaults: Settings = {
  theme: 0,
  weather: 0,
  day: false,
  lamp: true,
  power: true,
  lights: true,
};
