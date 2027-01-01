type NodeInfo = [name: string, detail: string];
export type Flow = {
  title: string;
  left: NodeInfo;
  middle: NodeInfo[];
  right: NodeInfo;
};
export type Project = {
  name: string;
  date: string;
  overview: string;
  repo: string;
  demo: string;
  action: string;
  color: string;
  metric: string;
  measure: string;
  result: string;
  challenge: string;
  solution: string;
  scope: string;
  image: string;
  caption: string;
  stack: string[];
  flows: Flow[];
};
export const projects: Project[] = [
  {
    name: "InferenceGrid",
    date: "December 2026",
    overview: "Multi-agent AI orchestration",
    repo: "InferenceGrid",
    demo: "https://inferencegrid.vercel.app/",
    action: "Live demo · Invite only",
    color: "#65e4ce",
    metric: "38.3%",
    measure: "lower median workflow latency",
    result:
      "Caching cut median latency by 38.3% in three paired local runs after warmup. 176 automated tests passed.",
    challenge:
      "A review can stall when a worker disappears. Even a completed run can leave a reader unsure which claims the source supports.",
    solution:
      "I built a Python scheduler that runs independent agents in parallel and waits for committed results before starting dependent tasks. A React monitor follows each task through evidence verification.",
    scope:
      "The Vercel demo runs the scheduler in a serverless function with Groq inference and Neon PostgreSQL. The distributed setup uses Redis workers and local Ollama inference.",
    image: "/project0.webp",
    caption: "Local run · Agent timeline and task inspector",
    stack: [
      "FastAPI",
      "Python",
      "React",
      "Redis",
      "PostgreSQL",
      "Groq",
      "Vercel",
    ],
    flows: [
      {
        title: "Review DAG",
        left: [
          "Plan",
          "The scheduler rejects cycles and prioritizes ready tasks. The planner releases three independent analyses.",
        ],
        middle: [
          [
            "Architecture",
            "This agent inspects the repository structure. Each analysis can proceed as soon as the plan commits.",
          ],
          [
            "Dependencies",
            "Dependency findings must cite the source. A model suggestion alone cannot establish a version.",
          ],
          [
            "Performance",
            "The performance agent can propose a test. Without supporting evidence its claim stays unresolved.",
          ],
        ],
        right: [
          "Verify",
          "Once all three branches commit, the verifier checks claims against source declarations. The final report separates verified and unresolved findings.",
        ],
      },
      {
        title: "Distributed execution",
        left: [
          "FastAPI",
          "The API commits task state and dispatch intent together in PostgreSQL. The control plane also routes model calls to Ollama.",
        ],
        middle: [
          [
            "Outbox relay",
            "The relay publishes committed work to Redis Streams. An interrupted dispatch can resume from the outbox.",
          ],
        ],
        right: [
          "Workers",
          "Workers claim deliveries under time-limited leases. Generation checks reject late results. Automated retries and checkpoint recovery resume interrupted work.",
        ],
      },
    ],
  },
  {
    name: "DeployForge",
    date: "December 2026",
    overview: "Cloud & DevOps platform",
    repo: "Deploy_forge",
    demo: "https://deployforge-portfolio-six.vercel.app/",
    action: "Public showcase",
    color: "#ffad69",
    metric: "111/111",
    measure: "local traffic probes passed",
    result:
      "All 111 local traffic-switching probes succeeded. Separate automated deployment and resilience tests exercised failed releases and recovery.",
    challenge:
      "A successful Docker build says little about how a release will behave once it receives traffic.",
    solution:
      "I built a Git-based deployment pipeline that tests a candidate alongside the active container. The worker switches Nginx only after readiness checks and keeps the previous release available for rollback.",
    scope:
      "The public showcase presents recorded results. Locally, Terraform provisions Docker resources, checks drift and tears them down. AWS configurations were validated only. React Flow maps infrastructure, Prometheus collects metrics and Grafana displays them.",
    image: "/project1.webp",
    caption: "Local infrastructure · React Flow dependency graph",
    stack: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Docker",
      "Nginx",
      "Terraform",
      "Prometheus",
      "Grafana",
    ],
    flows: [
      {
        title: "Build pipeline",
        left: [
          "Git commit",
          "The Next.js interface sends a selected commit to the Node.js API. PostgreSQL stores deployment state.",
        ],
        middle: [
          [
            "BullMQ",
            "The API queues a deployment job through Redis. The worker resolves the build and records progress.",
          ],
        ],
        right: [
          "Docker",
          "The deployment worker builds the selected revision and starts a candidate alongside the active container.",
        ],
      },
      {
        title: "Traffic switch",
        left: [
          "Client",
          "The project URL stays the same while the deployment changes.",
        ],
        middle: [
          [
            "Nginx",
            "After consecutive readiness checks, the worker validates and reloads the proxy configuration. Use the controls to simulate a release.",
          ],
        ],
        right: [
          "Blue",
          "The current release continues serving traffic during the candidate build. If the promoted release fails monitoring, automatic rollback restores the standby.",
        ],
      },
    ],
  },
  {
    name: "Medicare",
    date: "October 2026",
    overview: "Full-stack telemedicine",
    repo: "MediCare",
    demo: "https://medi-care-five-theta.vercel.app/",
    action: "Live demo",
    color: "#73cfff",
    metric: "1,000",
    measure: "competing booking requests",
    result:
      "One reservation and 999 expected conflicts in a local same-slot test with 40 concurrent clients. No duplicate bookings.",
    challenge:
      "Two patients can select the same appointment before either sees the other booking. An availability check in the browser alone cannot prevent that race.",
    solution:
      "I enforced the scheduling rule in PostgreSQL. Role-based access connects doctors and patients through booking, video consultations, persistent chat and version-controlled digital prescriptions.",
    scope:
      "Docker packages the application. Automated API, integration and end-to-end tests cover its core workflows. The demo uses the MediConnect name.",
    image: "/project2.webp",
    caption: "MediConnect · Doctor workspace with test data",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "WebRTC",
      "Socket.IO",
      "Docker",
    ],
    flows: [
      {
        title: "Booking",
        left: [
          "React",
          "Patients choose a slot. The client supplies an idempotency key so retries can safely repeat a request.",
        ],
        middle: [
          [
            "Node.js API",
            "The Express API checks the session and role, then writes the appointment and its outbox event in one transaction.",
          ],
        ],
        right: [
          "PostgreSQL",
          "An exclusion constraint rejects overlapping intervals, including buffers, even when two requests arrive together.",
        ],
      },
      {
        title: "Consultation",
        left: [
          "Doctor",
          "The clinician opens a consultation linked to a scheduled appointment and can issue a versioned prescription.",
        ],
        middle: [
          [
            "Socket.IO",
            "The server checks the session, handles signaling and supports persisted chat replay.",
          ],
          [
            "WebRTC",
            "The two browsers exchange media over WebRTC. The call can fall back to audio as network conditions change.",
          ],
        ],
        right: [
          "Patient",
          "The patient joins the appointment and receives video, messages and follow-up care through the same account.",
        ],
      },
    ],
  },
];
