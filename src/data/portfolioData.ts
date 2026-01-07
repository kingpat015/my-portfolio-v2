// src/data/portfolioData.ts
// Lahat ng data para sa portfolio

import { PortfolioData } from "../types";

// Import images
import dpms1 from "../assets/dpms_1.jpg";
// import dpms2 from "../assets/dpms_2.jpg";
import esign1 from "../assets/esign_1.jpg";
import esign2 from "../assets/esign_2.jpg";
import esign3 from "../assets/esign_3.jpg";
import esign4 from "../assets/esign_4.jpg";
import esign5 from "../assets/esign_5.jpg";
import esign6 from "../assets/esign_6.jpg";
import esign7 from "../assets/esign_7.jpg";
import esign8 from "../assets/esign_8.jpg";
import prodPlan1 from "../assets/prod-plan_1.jpg";
import prodPlan2 from "../assets/prod-plan_2.jpg";
import prodPlan3 from "../assets/prod-plan_3.jpg";
import prodPlan4 from "../assets/prod-plan_4.jpg";

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: "PATRICK LEIMUEL AGANOS",
    title: "IT Support / Programmer",
    summary:
      "Resourceful IT Support Specialist with 4+ years of experience delivering reliable technical solutions and maintaining critical infrastructure. Adept at resolving complex hardware, software, and network issues, ensuring minimal downtime and maximum productivity. Skilled in developing internal web-based tools that optimize IT workflows, demonstrating both technical support and programming expertise. Known for proactive problem-solving, clear communication, and cross-functional collaboration.",
    contact: {
      phone: "0991-378-2181",
      email: "kingpatrickleimuel15@gmail.com",
      address: "Mamon Rd., Purok 7, Brgy. Pansol, Calamba City, Laguna",
    },
  },

  experience: {
    title: "IT Support / Programmer",
    company: "Exelpack Corporation",
    period: "May 2021 – Present",
    location: "Calamba City, Laguna",
    responsibilities: [
      "Provided Tier 1 & 2 technical support for 30+ users",
      "Maintained and upgraded network infrastructure (routers, switches, servers)",
      "Managed Windows system deployments, updates, and patching",
      "Conducted cybersecurity and systems training for end users",
      "Developed internal web-based tools to streamline IT operations",
      "Managed IT hardware procurement and vendor coordination",
      "Migrated and maintained ERP / SAP systems across departments",
    ],
  },

  awsProjects: [
    {
      title: "EC2 Deployment",
      subtitle: "Cloud Infrastructure",
      role: "Cloud Administrator",
      tech: ["Amazon EC2", "Elastic IPs", "CloudWatch"],
      features: [
        "m5.large instances for optimal performance",
        "Firewall configuration and security groups",
        "Real-time performance monitoring with CloudWatch",
        "Automated backup and snapshot management",
      ],
      icon: "🚀",
      images: [
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
        "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
      ],
    },
    {
      title: "Windows Server 2025 Hosting",
      subtitle: "Enterprise Server Management",
      role: "Systems Administrator",
      tech: ["Windows Server 2025", "RDP", "Security Hardening"],
      features: [
        "Secure remote desktop access configuration",
        "OS hardening and security compliance",
        "On-premises system integration",
        "Active Directory and Group Policy management",
      ],
      icon: "💻",
      images: [
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
        "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800&q=80",
        "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800&q=80",
      ],
    },
    {
      title: "IAM Management",
      subtitle: "Security & Access Control",
      role: "Security Administrator",
      tech: ["AWS IAM", "Role-based Access", "Policy Management"],
      features: [
        "User roles and permission policies",
        "Multi-factor authentication setup",
        "Credential segregation and rotation",
        "Access auditing and compliance monitoring",
      ],
      icon: "🔐",
      images: [
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
        "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80",
        "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=800&q=80",
      ],
    },
    {
      title: "QuickBooks Cloud Hosting",
      subtitle: "Financial Systems on AWS",
      role: "Cloud Solutions Architect",
      tech: ["AWS EC2", "QuickBooks Desktop", "Network Storage"],
      features: [
        "Multi-user concurrent access",
        "Shared network drives for file management",
        "Cloud-based accounting system migration",
        "Automated backup and disaster recovery",
      ],
      icon: "💼",
      images: [
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      ],
    },
  ],

  internalProjects: [
    {
      title: "EMMC eSign System",
      subtitle: "Digital Signature & Document Management Platform",
      role: "Full Stack Developer",
      tech: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "PDF-lib",
        "JWT",
      ],
      features: [
        "Digital signature capture with canvas-based interface",
        "PDF document generation and manipulation",
        "Multi-user authentication and authorization",
        "Document workflow and approval chains",
        "Secure signature verification and validation",
        "Audit trail and compliance logging",
        "Centralized document tracking and version control",
      ],
      icon: "✍️",
      highlight: true,
      images: [esign1, esign2, esign3, esign4, esign5, esign6, esign7, esign8],
    },
    {
      title: "DPMS - Daily Production Monitoring System",
      subtitle: "Real-time Production Tracking & Analytics Platform",
      role: "Full Stack Developer",
      tech: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Chart.js",
        "WebSocket",
      ],
      features: [
        "Real-time production data monitoring and visualization",
        "Automated daily production reports generation",
        "Performance analytics and trend analysis",
        "Multi-department production tracking",
        "Customizable dashboards and KPI metrics",
        "Export functionality for reports (Excel, PDF)",
        "Role-based access control for different departments",
      ],
      icon: "📊",
      images: [dpms1],
    },
    {
      title: "Production Planning System",
      subtitle: "Manufacturing Workflow & Schedule Management",
      role: "Full Stack Developer",
      tech: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "React Big Calendar",
        "Zustand",
      ],
      features: [
        "Interactive production scheduling and calendar view",
        "Capacity planning and resource allocation",
        "Material requirements planning (MRP) integration",
        "Work order management and tracking",
        "Bottleneck identification and optimization suggestions",
        "Automated schedule conflict detection",
        "Integration with inventory and DPMS systems",
      ],
      icon: "📅",
      images: [prodPlan1, prodPlan2, prodPlan3, prodPlan4],
    },
    {
      title: "EMMCRMS",
      subtitle: "Internal Ticketing System",
      role: "Full-Stack Developer",
      tech: ["PHP", "JavaScript", "CSS", "MySQL"],
      features: [
        "Ticket creation and tracking system",
        "Admin and technician dashboards",
        "Reporting and performance metrics",
        "Improved resolution time and transparency",
        "Replaced manual ticket handling",
        "Email notifications and status updates",
      ],
      icon: "🎫",
      images: [
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
      ],
    },
  ],

  skills: [
    {
      category: "Operating Systems",
      items: ["Windows OS", "Basic Linux"],
    },
    {
      category: "Networking",
      items: [
        "LAN/WAN",
        "IP Configuration",
        "Cabling",
        "Router & Switch Maintenance",
      ],
    },
    {
      category: "Programming & Frameworks",
      items: ["PHP", "Laravel", "JavaScript", "ReactJS", "Ant Design", "CSS"],
    },
    {
      category: "Developer Tools",
      items: [
        "Git",
        "Version Control",
        "Ticketing Systems",
        "Remote Desktop Support",
      ],
    },
    {
      category: "Hardware",
      items: ["PC Building", "Printer Setup", "Device Troubleshooting"],
    },
    {
      category: "Cloud & Hosting",
      items: ["AWS (EC2, S3)", "Hostinger"],
    },
    {
      category: "Security & Maintenance",
      items: ["Backups", "Access Control", "Antivirus Configuration"],
    },
  ],

  references: [
    {
      name: "Gabriel Olivares",
      title: "IT Programmer",
      company: "Cellair Corp.",
      phone: "0991-743-5889",
    },
    {
      name: "Jesson Jei Rebua",
      title: "Software Engineer",
      company: "Samsung Electronics",
      phone: "0968-854-5608",
    },
    {
      name: "Analyn Lompero",
      title: "CS / Graphics Designer",
      company: "Minamoto Enterprises",
      phone: "0938-636-6289",
    },
  ],
};
