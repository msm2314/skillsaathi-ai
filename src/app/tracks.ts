export const tracks = [
  {
    id: "java", title: "Java Backend", icon: "{ }", focus: "Building APIs and services",
    skills: ["Java & collections", "SQL & data modeling", "Spring Boot & REST", "Testing & deployment"],
    projects: [
      { title: "Job Application Tracker", brief: "Build a REST API that tracks applications by company, status, and deadline.", milestones: ["Model applications and statuses", "Implement CRUD, filters, and validation", "Add integration tests and document the API"] },
      { title: "Inventory Service", brief: "Track products and stock movements with a relational database.", milestones: ["Design the schema and migrations", "Implement stock updates and low-stock queries", "Test invalid updates and publish setup instructions"] },
    ],
  },
  {
    id: "android", title: "Android with Kotlin", icon: "▯", focus: "Building mobile experiences",
    skills: ["Kotlin fundamentals", "Jetpack Compose", "Room & app state", "Testing & release"],
    projects: [
      { title: "Habit Tracker", brief: "Build a Compose app that records habits and shows weekly streaks.", milestones: ["Sketch the screens and model habits", "Persist entries with Room", "Test state restoration and record a demo"] },
      { title: "Expense Log", brief: "Capture expenses offline and group spending by category.", milestones: ["Build a Compose entry form", "Save and filter expenses locally", "Test input validation and document the app"] },
    ],
  },
  {
    id: "python", title: "Python Data", icon: "∿", focus: "Analyzing data and finding patterns",
    skills: ["Python fundamentals", "pandas & data cleaning", "SQL & visualization", "Analysis & reporting"],
    projects: [
      { title: "Mobility Demand Dashboard", brief: "Find peak travel hours using a public trip dataset.", milestones: ["Import data and document missing values", "Aggregate trips by hour and weekday", "Publish charts with findings and limitations"] },
      { title: "Sales Data Quality Report", brief: "Audit a sales dataset and quantify duplicate and missing records.", milestones: ["Define validation rules", "Summarize issues by category", "Export a reproducible report"] },
    ],
  },
  {
    id: "react", title: "React Frontend", icon: "✳", focus: "Designing interactive web interfaces",
    skills: ["HTML, CSS & accessibility", "JavaScript & TypeScript", "React & state", "Testing & deployment"],
    projects: [
      { title: "Study Planner", brief: "Create a responsive planner with a weekly schedule and local persistence.", milestones: ["Build accessible task entry and layout", "Add filtering and persist state", "Test keyboard flows and deploy the app"] },
      { title: "Open Library Explorer", brief: "Search books through the Open Library API and save a reading list.", milestones: ["Build search with loading and error states", "Add book details and a saved list", "Test empty results and publish a demo"] },
    ],
  },
];

export const durations = [4, 8, 12] as const;
export const levels = ["New to it", "Practicing", "Can apply it"];
export const phases = [
  ["Learn the foundations", "Practice with small exercises and write down what you can explain."],
  ["Build a small feature", "Apply the basics to a small feature and check it with sample inputs."],
  ["Complete a project", "Use Project Lab milestones to build a working project and record your decisions."],
  ["Polish and publish", "Test edge cases, document setup, and add evidence to your portfolio."],
];
