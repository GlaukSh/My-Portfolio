import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "Shop.Ipko Platform",
    description:
      "API development: Building REST or GraphQL endpoints for mobile plans, payments, or user data.Database integration: Managing user accounts, transactions, and service packages using SQL or NoSQL databases.Implementing business logic like verifying eligibility for a plan or calculating bundle discounts.Security: Ensuring safe handling of personal and payment information, input validation, and secure authentication.",
    tags: ["React", "TypeScript", "PHP", "MYSQL"],
    liveUrl: "https://shop.ipko.com/",
    repoUrl: "#",
    featured: true,
  },
  {
    title: "eShop.Ipko",
    description:
      "Contributed to the development and enhancement of a scalable eCommerce platform by implementing core features such as product management, shopping cart functionality, secure authentication, and payment integration. Optimized application performance, improved database queries, and ensured responsive design across devices. Collaborated with cross-functional teams to deliver new features, fix bugs, and maintain system reliability.",
    tags: ["Python", "PHP", "GitHub", "FastAPI", "Docker", "React", "TypeScript"],
    liveUrl: "https://eshop.ipko.com/",
    repoUrl: "#",
    featured: true,
  },
  {
    title: "PSM",
    description:
      "This platform is designed for IPKO’s sales agents to manage their daily operations efficiently. It allows each agent to process sales transactions directly, track their individual performance metrics, and monitor progress toward sales targets. In addition, the platform provides real-time inventory management, enabling agents and managers to keep track of stock levels, product availability, and replenishment needs. Comprehensive dashboards visualize key performance indicators (KPIs), such as monthly and quarterly sales, conversion rates, and inventory trends, while reporting tools allow employees to analyze historical data and optimize sales strategies. By combining sales tracking with stock management, the platform ensures streamlined operations and data-driven decision-making for the sales team.",
    tags: ["Python", "MYSQL", "Django", "Docker"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "VCCE",
    description:
      "This platform is designed to streamline customer relationship management for IPKO’s internal teams. It allows employees to efficiently manage client information, track interactions, and monitor the progress of ongoing tasks and projects. The CRM provides comprehensive dashboards and reporting tools to visualize key metrics, such as client engagement, sales opportunities, and task completion rates. Features include lead and account management, activity tracking, and automated notifications to ensure timely follow-ups. By centralizing customer data and workflows, the platform enhances collaboration among teams, improves response times, and supports data-driven decision-making across the organization.",
    tags: ["PHP", "MYSQL", "JavaScript", "Tailwind"],
  },
];

const ProjectCard = ({ project }: { project: Project }) => (
  <div
    className={`group glass-card relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_30px_hsl(199_89%_48%/0.1)] ${
      project.featured ? "sm:col-span-2" : ""
    }`}
  >
    {project.featured && (
      <span className="absolute right-4 top-4 rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
        Featured
      </span>
    )}
    <h3 className="mb-2 text-lg font-bold text-foreground">{project.title}</h3>
    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
    <div className="mb-4 flex flex-wrap gap-2">
      {project.tags.map((tag) => (
        <span
          key={tag}
          className="rounded-md border border-border bg-secondary px-2 py-0.5 text-xs text-muted-foreground"
        >
          {tag}
        </span>
      ))}
    </div>
    <div className="flex gap-3">
      <a
        href={project.liveUrl}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-primary transition hover:text-primary/80"
      >
        <ExternalLink size={13} /> Live Demo
      </a>
      <a
        href={project.repoUrl}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition hover:text-foreground"
      >
        <Github size={13} /> Source
      </a>
    </div>
  </div>
);

const ProjectsGrid = () => (
  <div className="grid gap-4 sm:grid-cols-2">
    {projects.map((project) => (
      <ProjectCard key={project.title} project={project} />
    ))}
  </div>
);

export default ProjectsGrid;
