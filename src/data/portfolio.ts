export interface SkillItem {
  name: string;
  category:
  | "Frontend"
  | "Frameworks"
  | "UI"
  | "State Management"
  | "API"
  | "Tools";
  accent: string;
  short: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  contribution: string;
  highlights?: string[];
  technologies: string[];
  links: ProjectLink[];
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startYear: number;
  startMonth: number; // 1-12
  endYear?: number;
  endMonth?: number;
  periodLabel: string;
  trainingNote?: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  duration: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName:
  | "atom"
  | "layers"
  | "smartphone"
  | "plug"
  | "gauge"
  | "code";
  highlight: string;
}

/**
 * Dynamically calculates years and months from a start year/month to end (or current date).
 */
export function calculateExperienceDuration(
  startYear: number,
  startMonth: number,
  endYear?: number,
  endMonth?: number,
  referenceDate: Date = new Date()
): {
  years: number;
  months: number;
  totalMonths: number;
  decimalYears: number;
  formatted: string;
} {
  const targetYear = endYear ?? referenceDate.getFullYear();
  const targetMonth = endMonth ?? referenceDate.getMonth() + 1;

  const totalMonths = Math.max(
    0,
    (targetYear - startYear) * 12 + (targetMonth - startMonth)
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const decimalYears = Number((totalMonths / 12).toFixed(1));

  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "Year" : "Years"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "Month" : "Months"}`);
  const formatted = parts.length > 0 ? parts.join(" ") : "Less than a month";

  return { years, months, totalMonths, decimalYears, formatted };
}

export const PROFILE = {
  firstName: "PANKAJ",
  lastName: "PUNDIR",
  name: "Pankaj Singh",
  shortName: "P7P",
  role: "REACT / NEXT.JS DEVELOPER",
  companyTitle: "Web Developer at Rowthtech",
  tagline:
    "Web Developer at Rowthtech in Chandigarh building React.js, Next.js, real-time WebSocket, and payment-integrated web applications.",
  summary:
    "Experienced Software Developer adept in bringing forth expertise in design, installation, and building responsive React.js & Next.js web applications integrated with Node.js, Express.js, MongoDB, Socket.io, and online payment gateways.",
  location: "Industrial Area Phase 1, Chandigarh",
  email: "pankajpundir228@gmail.com",
  phone: "7668038069",
  whatsapp:
    "https://wa.me/917668038069?text=Hi%20Pankaj%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20or%20opportunity.",
  languages: ["Hindi", "English"],
  cvUrl: "/images/pankajsingh-cv.jpeg",
  portraitCutoutUrl: "/images/pankaj-banner-cutout.png",
  aboutCutoutUrl: "/images/pankaj-hero-cutout.png",
  skillsCutoutUrl: "/images/pankaj-standing-cutout.png",
  experienceCutoutUrl: "/images/pankaj-about-cutout.png",
  contactCutoutUrl: "/images/pankaj-closeup-cutout.png",
  logoUrl: "/images/logo.jpeg",
  careerStartYear: 2023,
  careerStartMonth: 5, // May 2023
  socials: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/pankaj-singh-1749542b3",
      handle: "pankaj-singh-1749542b3",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/itsp_7_p?igsh=NXQzYTh1emlwa2E=",
      handle: "@itsp_7_p",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/pankajpundir.pankaj.79",
      handle: "Pankaj Pundir",
    },
  ],
};

export const SKILLS: SkillItem[] = [
  { name: "React.js", category: "Frontend", accent: "#9eff1f", short: "Re" },
  { name: "Next.js", category: "Frontend", accent: "#e4e4e7", short: "Nx" },
  {
    name: "JavaScript (ES6+)",
    category: "Frontend",
    accent: "#facc15",
    short: "JS",
  },
  { name: "HTML5", category: "Frontend", accent: "#fb923c", short: "H5" },
  { name: "CSS3", category: "Frontend", accent: "#60a5fa", short: "C3" },
  { name: "Node.js", category: "Frameworks", accent: "#4ade80", short: "Nd" },
  { name: "Express.js", category: "Frameworks", accent: "#cbd5e1", short: "Ex" },
  { name: "MongoDB", category: "Frameworks", accent: "#22c55e", short: "MG" },
  { name: "Bootstrap 5", category: "UI", accent: "#a78bfa", short: "B5" },
  { name: "React-Bootstrap", category: "UI", accent: "#38bdf8", short: "RB" },
  { name: "Material UI", category: "UI", accent: "#60a5fa", short: "MU" },
  {
    name: "Redux",
    category: "State Management",
    accent: "#c084fc",
    short: "Rx",
  },
  { name: "Fetch API", category: "API", accent: "#4ade80", short: "FA" },
  { name: "Axios", category: "API", accent: "#818cf8", short: "Ax" },
  {
    name: "Socket.io (WebSocket)",
    category: "API",
    accent: "#2dd4bf",
    short: "WS",
  },
  { name: "Stripe", category: "API", accent: "#a3e635", short: "St" },
  { name: "Razorpay", category: "API", accent: "#38bdf8", short: "Rp" },
  { name: "PayPal & Google Pay", category: "API", accent: "#60a5fa", short: "PP" },
  { name: "Git", category: "Tools", accent: "#f87171", short: "Gt" },
  { name: "Postman", category: "Tools", accent: "#fb923c", short: "PM" },
  { name: "VS Code", category: "Tools", accent: "#38bdf8", short: "VS" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "bmg-buyer",
    title: "BMG – E-commerce & Auction Platform (Buyer)",
    category: "E-Commerce & Live Auctions",
    description:
      "Developed an e-commerce platform allowing users to buy products directly or bid in live auctions with automated winner email notifications and card checkout.",
    contribution:
      "Built the Buy Now & live Auction bidding flows, real-time WebSocket chat, Redux large-scale state flow, and Stripe card payment integration.",
    highlights: [
      "Buy Now instant product purchase and live Auction bidding flows",
      "Real-time chat using WebSockets for buyer-seller communication",
      "Redux integration for large-scale data flow and Stripe payment checkout",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux",
      "WebSockets",
      "Stripe API",
    ],
    links: [
      { label: "Live Site", href: "http://103.185.212.117:5005/bmg/home" },
    ],
    featured: true,
  },
  {
    id: "bmg-seller",
    title: "BMG Seller – Product & Auction Management",
    category: "Seller Portal & Real-Time Bidding",
    description:
      "Created a platform for sellers to manage products and monitor buyers' bidding activity in real time for direct purchases and live auctions.",
    contribution:
      "Implemented real-time bid tracking, WebSocket chat, fairness logic hiding sellers' own listings when registered as buyers, and Redux global state.",
    highlights: [
      "Real-time bid tracking and chat system using WebSockets",
      "Fairness logic hiding sellers' own listings if registered as buyers",
      "Redux global state management across complex seller workflows",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux",
      "WebSockets",
    ],
    links: [
      {
        label: "Live Site",
        href: "http://103.185.212.117:5006/account/login",
      },
    ],
  },
  {
    id: "padel-booking",
    title: "PADEL – User & Admin Booking Platform",
    category: "Full-Stack Court Booking",
    description:
      "Full-stack web application for Padel court booking management where admins manage slots, schedules, and payments while users book courts and pay online.",
    contribution:
      "Built both User and Admin panels and integrated Stripe, PayPal, and Google Pay payment gateways for seamless online transactions.",
    highlights: [
      "Admin panel for creating and managing court slots, schedules, and payments",
      "User panel for checking court availability, booking, and paying online",
      "Multi-gateway integration: Stripe API, PayPal API, and Google Pay API",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe API",
      "PayPal API",
      "Google Pay API",
    ],
    links: [
      {
        label: "User Panel",
        href: "http://103.185.212.117:5660/home",
      },
      {
        label: "Admin Panel",
        href: "http://103.185.212.117:5660/admin/login",
      },
    ],
  },
  {
    id: "task-manager",
    title: "Task Manager – Employee Task Management System",
    category: "Team Productivity & RBAC",
    description:
      "Task management web application designed for companies to assign, update, and monitor employee tasks with centralized communication.",
    contribution:
      "Implemented role-based access control separating employer task creation/tracking and employee progress/completion workflows.",
    highlights: [
      "Employers create, update, and track tasks for each employee",
      "Employees view assigned work, update progress, and mark completion",
      "Role-based access control differentiating employer and employee features",
    ],
    technologies: ["Role-Based Access Control", "Task Tracking"],
    links: [
      { label: "Live Site", href: "http://taskmanagerteam.rowthtech.com" },
    ],
  },
  {
    id: "foot-on-shoes",
    title: "Foot On Shoes",
    category: "E-Commerce Website",
    description:
      "Online footwear shopping website built for browsing products and completing online purchases.",
    contribution:
      "Developed the storefront user interface and product purchasing flow.",
    technologies: ["E-Commerce"],
    links: [{ label: "Live Site", href: "https://fos.co.in/" }],
  },
  {
    id: "mozimo",
    title: "Mozimo",
    category: "Chocolates E-Commerce & Admin",
    description:
      "Chocolates e-commerce website enabling customers to purchase products while allowing the store owner to update and manage store items via admin controls.",
    contribution:
      "Built the customer shopping experience alongside owner admin item management.",
    technologies: ["E-Commerce", "Admin Catalog Management"],
    links: [],
  },
  {
    id: "rcm-landing",
    title: "RCM Landing",
    category: "Product Landing & Purchase",
    description:
      "Landing and purchase website created for meditation products.",
    contribution:
      "Designed and implemented the product landing experience and purchase flow.",
    technologies: ["Landing Page", "Purchase Flow"],
    links: [],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "rowthtech-react-dev",
    role: "React Developer (Web Developer)",
    company: "Rowthtech",
    location: "Chandigarh",
    startYear: 2023,
    startMonth: 5,
    periodLabel: "May 2023 – Present",
    trainingNote: "Includes 8 Months Training",
    summary:
      "Developing React.js and Next.js web applications including e-commerce storefronts, real-time auction & WebSocket chat portals, court booking platforms, and employee task management systems.",
    highlights: [
      "Built full-stack React.js interfaces integrated with Node.js, Express.js, and MongoDB.",
      "Implemented real-time bidding and messaging workflows using Socket.io (WebSockets) and Redux.",
      "Integrated online payment gateways including Stripe, Razorpay, PayPal, and Google Pay.",
      "Delivered role-based user and admin management dashboards across multiple client products.",
    ],
    stack: [
      "React.js",
      "Next.js",
      "Redux",
      "Socket.io",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe / Razorpay / PayPal",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "vidya-jyoti",
    institution: "Vidya Jyoti Eduversity",
    location: "Chandigarh",
    degree: "B.Sc. IT",
    duration: "June 2023 – Pursuing",
  },
  {
    id: "gic-gheradhar",
    institution: "GIC Gheradhar",
    location: "Tehri Garhwal, Uttarakhand",
    degree: "Higher Secondary Certificate",
    duration: "June 2021 – April 2022",
  },
  {
    id: "ghss-kyara",
    institution: "GHSS Kyara",
    location: "Tehri Garhwal, Uttarakhand",
    degree: "High School Diploma",
    duration: "June 2019 – April 2020",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "react-dev",
    title: "React.js Development",
    description:
      "Building scalable React applications with modular components, hooks, and Redux state management.",
    iconName: "atom",
    highlight: "Components & Redux",
  },
  {
    id: "nextjs-dev",
    title: "Next.js Development",
    description:
      "Creating fast Next.js App Router sites with clean routing, SEO metadata, and API route handlers.",
    iconName: "layers",
    highlight: "App Router",
  },
  {
    id: "responsive-ui",
    title: "Responsive UI Development",
    description:
      "Crafting mobile-first interfaces using HTML5, CSS3, Bootstrap 5, React-Bootstrap, and Material UI.",
    iconName: "smartphone",
    highlight: "Bootstrap & MUI",
  },
  {
    id: "api-integration",
    title: "API & Payment Integration",
    description:
      "Integrating REST APIs (Fetch/Axios), Socket.io WebSockets, and Stripe, Razorpay, PayPal, and Google Pay.",
    iconName: "plug",
    highlight: "REST, WS & Payments",
  },
  {
    id: "web-optimization",
    title: "Website Optimization",
    description:
      "Improving rendering speed, GPU-friendly animations, and responsive behavior across desktop and mobile.",
    iconName: "gauge",
    highlight: "Smooth 60fps UI",
  },
  {
    id: "frontend-dev",
    title: "Frontend Development",
    description:
      "End-to-end user and admin panel interfaces connected with Node.js, Express.js, and MongoDB.",
    iconName: "code",
    highlight: "User & Admin UIs",
  },
];
