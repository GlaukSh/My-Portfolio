import { Briefcase, GraduationCap } from "lucide-react";

interface TimelineItem {
  title: string;
  subtitle: string;
  date: string;
  description: string;
  tags?: string[];
}

const experiences: TimelineItem[] = [
  {
    title: "Business Application Developer",
    subtitle: "IPKO Telecommunications, Pristina, District of Pristina, Kosovo.",
    date: "Jan 2023 — Present",
    description:
      "Design and develop software applications tailored to meet business requirements. · Test and debug applications to ensure quality and  resolve any issues.Provide ongoing maintenance and support for developed applications. · Integrate new applications with existing systems and infrastructure.",
    tags: ["React", "JavaScript", "Python", "MySQL"],
  },
  {
    title: "SEO (Search Engine Optimization) Specialist",
    subtitle: "Elkos Group Ks, Pristina, District of Pristina, Kosovo",
    date: "Jan 2021 - Oct 2022",
    description:
      "EBAA ecommerce company part of ELKOS GROUP Responsibilities:Conducting keyword research to identify relevant search terms and phrases. · Analyzing website performance using SEO tools such as Google Analytics. · Providing recommendations for website improvements based on SEO best practices and data analysis.Developing and implementing link building strategies to increase the authority and credibility of the website",
    tags: ["Google PageSpeed Insights", "Lighthouse", "Ahrefs", "SEMrush, Moz, Google Analytics, Google Search Console"],
  },
  {
    title: "Assistant Programmer",
    subtitle: "Ecohigjiena, Gjilan, District of Gjilan, Kosovo",
    date: "Sep 2019 - Dec 2021",
    description:
      "Responsibilities: · Assisting with documentation tasks, such as writing technical specifications. · Assisting in the development and implementation of software solutions. · Debugging, testing, and troubleshooting code to ensure functionality and performance.Maintaining awareness of industry trends and advancements in software development",
    tags: ["MYSQL", "JavaScript", "PHP", "WordPress"],
  },
];

const education: TimelineItem[] = [
  {
    title: "Master of Information and Computer Science,Computer Science and Communication Technology",
    subtitle: "University of Prizren Ukshin Hoti, Prizren, District of Prizren, Kosovo",
    date: "2025 - Graduated",
    description:
      "Graduated with a Master of Science (MSc) in Computer Science, focusing on scalable systems and software architecture.",
  },
  {
    title: "Bachelor Graduate, Computer Science and Communication Technology",
    subtitle: "University of Prizren Ukshin Hoti, Prizren, District of Prizren, Kosovo",
    date: "2021 - Graduated",
    description:
      "Completed a Bachelor of Science (BSc) in Computer Science with a focus on web development and database systems.",
  },
];

const TimelineEntry = ({ item, icon }: { item: TimelineItem; icon: React.ReactNode }) => (
  <div className="group relative flex gap-4">
    {/* Line & dot */}
    <div className="flex flex-col items-center">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-secondary text-primary transition-all duration-300 group-hover:border-primary group-hover:shadow-[0_0_16px_hsl(199_89%_48%/0.3)]">
        {icon}
      </div>
      <div className="w-px flex-1 bg-border/50" />
    </div>
    {/* Content */}
    <div className="pb-8">
      <span className="mb-1 inline-block rounded-full bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
        {item.date}
      </span>
      <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
      <p className="mb-2 text-sm text-muted-foreground">{item.subtitle}</p>
      <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
      {item.tags && (
        <div className="mt-3 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-border bg-secondary px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  </div>
);

export const ExperienceTimeline = () => (
  <div>
    {experiences.map((item) => (
      <TimelineEntry key={item.title} item={item} icon={<Briefcase size={16} />} />
    ))}
  </div>
);

export const EducationTimeline = () => (
  <div>
    {education.map((item) => (
      <TimelineEntry key={item.title} item={item} icon={<GraduationCap size={16} />} />
    ))}
  </div>
);