import { ValidSkills } from "./constants";

export interface CareerExperienceInterface {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: Date;
  endDate: Date | "Present";
  description: string[];
  achievements: string[];
  skills: ValidSkills[];
  companyUrl?: string;
  logo?: string;
}

export const careerExperiences: CareerExperienceInterface[] = [
  {
    id: "peng-huoth-group",
    position: "Full Stack Developer",
    company: "Peng Huoth Group",
    location: "Phnom Penh, Cambodia",
    startDate: new Date("2026-01-01"),
    endDate: "Present",
    description: [
      "Build web admin systems and REST APIs in Laravel for the group's business operations, from database design to deployment.",
      "Built the NestJS backend API for the Peng Huoth mobile app.",
      "Led the PH Ambassador API migration from Windows IIS to Ubuntu and Docker, including data migration and production cutover.",
      "Set up GitHub Actions CI/CD with automated staging deployments and approval-gated production releases.",
      "Extend the Angular web admin with new features for managing the mobile app.",
      "Troubleshoot production issues and make practical performance and reliability fixes.",
    ],
    achievements: [
      "Own web admin systems and REST APIs end to end in Laravel and NestJS, from database design through to the production server.",
      "Delivered the NestJS backend for the Peng Huoth mobile app, with Angular admin features to manage it.",
      "Configured separate staging and production environments so changes are tested before they reach users.",
    ],
    skills: [
      "Laravel",
      "Nest.js",
      "Angular",
      "PHP",
      "Typescript",
      "MySQL",
      "RESTful APIs",
      "Linux",
      "Docker",
      "GitHub Actions",
    ],
    logo: "/career/peng-huoth.jpeg",
  },
  // {
  //   id: "east-group",
  //   position: "R&D Software Engineer",
  //   company: "East Group",
  //   location: "Phnom Penh",
  //   startDate: new Date("2025-01-01"),
  //   endDate: "Present",
  //   description: [
  //     "Leading research and development initiatives to innovate and optimize internal business processes through advanced software solutions.",
  //     "Developing high-performance, scalable applications by applying modern software engineering principles and best practices.",
  //     "Collaborating with cross-functional teams to design and implement robust system architectures for enterprise-grade applications.",
  //     "Exploring and integrating emerging technologies to enhance system efficiency and user experience across platforms.",
  //   ],
  //   achievements: [
  //     "System Innovation: Spearheaded the research and implementation of new technologies, significantly improving operational workflows.",
  //     "Performance Optimization: Enhanced application performance and stability through rigorous code reviews and architectural improvements.",
  //     "Technical Leadership: Mentored junior developers and established best practices for secure and maintainable codebases.",
  //   ],
  //   skills: ["System Optimization", "Database Design", "RESTful APIs", "OOP", "MVC Architecture"],
  //   companyUrl: "#", // Placeholder URL
  //   logo: "/east-group.png", // Use logo if available
  // },
  {
    id: "wintech",
    position: "Backend Developer (R&D Officer)",
    company: "Wintech Software Development",
    location: "Phnom Penh, Cambodia",
    startDate: new Date("2023-01-01"),
    endDate: new Date("2025-12-31"),
    description: [
      "Built the backend of a loan and pawn management system in Laravel and MySQL, used across 5+ branches with 10,000+ transactions a day.",
      "Cut response time by 60% in the slowest workflows by profiling queries, adding indexes and simplifying backend logic.",
      "Designed and documented 50+ REST endpoints for loans, repayments, penalties, interest schedules and collateral tracking.",
      "Wrapped every financial write in a database transaction, with validation kept in one place.",
      "Moved batch interest calculations and mass notifications to Redis-backed queues so the system stayed responsive at peak hours.",
      "Built Spring Boot (Java) microservice APIs for an LMS, including notification and payment services, with separate databases behind a load balancer.",
      "Standardized development environments with Docker.",
    ],
    achievements: [
      "Backend for a loan and pawn system used across 5+ branches, with 10,000+ transactions a day.",
      "Cut response time by 60% in the slowest workflows.",
      "Designed and documented 50+ REST endpoints for the frontend team.",
      "Moved heavy batch work to Redis-backed queues.",
    ],
    skills: ["Laravel", "PHP", "MySQL", "RESTful APIs", "Docker", "Java", "Spring Boot"],
    companyUrl: "#",
    logo: "/wintech.png",
  },
];

export const education: CareerExperienceInterface[] = [
  {
    id: "beltei",
    position: "Bachelor of Software Engineering",
    company: "BELTEI International University",
    location: "Phnom Penh",
    startDate: new Date("2023-01-01"),
    endDate: new Date("2025-01-01"),
    description: [
      "Completed core software engineering coursework focused on algorithms, object-oriented design, and database systems.",
      "Built academic projects using MVC architecture, RESTful API principles, and normalized relational database design.",
      "Practiced collaborative development through team assignments, code reviews, and project documentation.",
      "Strengthened software testing, debugging, and requirement analysis skills through practical lab work.",
    ],
    achievements: [
      "Graduated with strong practical foundation in backend engineering and system design concepts.",
      "Delivered multiple end-to-end course projects with clear technical documentation and presentation.",
      "Consistently applied clean coding practices and structured problem-solving in capstone assignments.",
      "Built confidence in translating business requirements into maintainable software modules.",
    ],
    skills: [
      "OOP",
      "Database Design",
      "MVC Architecture",
      "RESTful APIs",
      "MySQL",
      "Git",
    ],
    logo: "/beltei.png",
  },
];
