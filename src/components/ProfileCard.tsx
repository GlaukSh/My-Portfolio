import { Github, Linkedin,Mail, Download, MapPin, Calendar } from "lucide-react";
import profilePhoto from "@/images/profilephoto2.jpg";
import cvFile from "@/documents/Glauk_Shabani_CV.pdf";

const socials = [
  { icon: Github, href: "https://github.com/GlaukSh", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/glauk-shabani-83a94a300", label: "LinkedIn" },
  { icon: Mail, href: "#contact", label: "Email" },
];

const stats = [
  { value: "3+", label: "Years Exp." },
  { value: "10+", label: "Projects" },
  { value: "5", label: "Certifications" },
];

const ProfileCard = () => {
  const handleDownloadCV = () => {
    // Create a temporary link element
    const link = document.createElement("a");
    link.href = cvFile;
    link.download = "Glauk_Shabani_CV.pdf"; // File name for download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <aside className="glass-card flex flex-col items-center rounded-2xl p-8 text-center">
      {/* Avatar */}
      <div className="relative mb-6">
        <div className="h-36 w-36 overflow-hidden rounded-full border-2 border-primary/30 bg-secondary">
          <img
            src={profilePhoto}
            alt="Profile"
            className="h-full w-full object-cover"
          />
        </div>
        {/* Online indicator */}
        <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-background bg-green-400" />
      </div>

      <h2 className="mb-1 text-xl font-bold text-foreground">Glauk Shabani</h2>
      <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
        Software Developer
      </p>

      <div className="mb-5 flex items-center gap-1.5 text-xs text-muted-foreground">
        <MapPin size={12} /> Prishtine, Kosovo
      </div>

      {/* Stats */}
      <div className="mb-6 grid w-full grid-cols-3 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg bg-secondary p-2.5">
            <div className="text-lg font-bold text-foreground">{s.value}</div>
            <div className="text-[10px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Availability */}
      <div className="mb-5 flex items-center gap-2 rounded-full bg-green-400/10 px-3 py-1.5 text-xs font-medium text-green-400">
        <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
        Available for work
      </div>

      {/* Socials */}
      <div className="mb-5 flex items-center gap-3">
        {socials.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className="rounded-full border border-border p-2 text-muted-foreground transition-all duration-200 hover:border-primary/50 hover:text-primary hover:shadow-[0_0_12px_hsl(199_89%_48%/0.3)]"
          >
            <Icon size={15} />
          </a>
        ))}
      </div>

      {/* Download CV */}
      <button
        onClick={handleDownloadCV}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_20px_hsl(199_89%_48%/0.4)]"
      >
        <Download size={14} /> Download CV
      </button>
    </aside>
  );
};

export default ProfileCard;