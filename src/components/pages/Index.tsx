import { useState, useEffect } from "react";
import Navbar from "@/components/NavBar";
import ProfileCard from "@/components/ProfileCard";
import AnimatedSection from "@/components/AnimatedSection";
import SkillsSection from "@/components/SkillsSection";
import { ExperienceTimeline, EducationTimeline } from "@/components/Timeline";
import ProjectsGrid from "@/components/ProjectsGrid";
import ContactSection from "@/components/ContactSection";
import { Code, Zap, Users, Lightbulb, ArrowUp } from "lucide-react";

const highlights = [
  { icon: Code, title: "Clean Architecture", desc: "Writing maintainable, scalable code with SOLID principles." },
  { icon: Zap, title: "Performance First", desc: "Optimizing for speed, from database queries to bundle size." },
  { icon: Users, title: "System Design Thinking", desc: "Designing maintainable architectures and making sound technical decisions." },
  { icon: Lightbulb, title: "Problem Solver", desc: "Turning complex business requirements into elegant solutions." },
];

const Index = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated orbs */}
      <div
        className="pointer-events-none fixed -left-32 -top-32 h-[500px] w-[500px] rounded-full opacity-30 blur-[100px]"
        style={{
          background: "radial-gradient(circle, hsl(199 89% 48%) 0%, transparent 70%)",
          animation: "float-orb 8s ease-in-out infinite",
        }}
      />
      <div
        className="pointer-events-none fixed -bottom-40 right-[-10%] h-[600px] w-[600px] rounded-full opacity-25 blur-[120px]"
        style={{
          background: "radial-gradient(circle, hsl(263 70% 58%) 0%, transparent 70%)",
          animation: "float-orb 10s ease-in-out infinite 2s",
        }}
      />
      <div
        className="pointer-events-none fixed left-[50%] top-[40%] h-[350px] w-[350px] rounded-full opacity-15 blur-[100px]"
        style={{
          background: "radial-gradient(circle, hsl(217 91% 60%) 0%, transparent 70%)",
          animation: "float-orb 14s ease-in-out infinite 5s",
        }}
      />

      <Navbar />

      <main className="mx-auto grid max-w-7xl gap-8 px-4 pb-16 pt-24 sm:px-6 lg:grid-cols-[300px_1fr] lg:px-8">
        {/* Left – Sticky Profile Card */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <AnimatedSection>
            <ProfileCard />
          </AnimatedSection>
        </div>

        {/* Right – Content Sections */}
        <div className="space-y-10">
          {/* About / Hero */}
          <AnimatedSection>
            <section id="about" className="glass-card rounded-2xl p-8 sm:p-10">
              <h1 className="gradient-text mb-2 text-4xl font-extrabold leading-tight sm:text-5xl">
                Hello
              </h1>
              <p className="mb-6 text-lg text-muted-foreground">
                Software Developer with 3+ years crafting high-performance web applications.
              </p>
              <p className="mb-8 max-w-xl leading-relaxed text-muted-foreground">
                I specialize in building scalable products from concept to deployment. Passionate about clean code,
                developer experience, and turning complex problems into simple, beautiful interfaces.
              </p>

              {/* Highlight cards */}
              <div className="grid gap-4 sm:grid-cols-2">
                {highlights.map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="group flex gap-3 rounded-xl border border-border/50 bg-secondary/50 p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_20px_hsl(199_89%_48%/0.08)]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
                      <p className="text-xs leading-relaxed text-muted-foreground">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </AnimatedSection>

          {/* Experience */}
          <AnimatedSection delay={100}>
            <section id="experience" className="glass-card rounded-2xl p-8 sm:p-10">
              <h2 className="gradient-text mb-6 text-2xl font-bold">Experience</h2>
              <ExperienceTimeline />
            </section>
          </AnimatedSection>

          {/* Education */}
          <AnimatedSection delay={100}>
            <section id="education" className="glass-card rounded-2xl p-8 sm:p-10">
              <h2 className="gradient-text mb-6 text-2xl font-bold">Education</h2>
              <EducationTimeline />
            </section>
          </AnimatedSection>

          {/* Skills */}
          <AnimatedSection delay={100}>
            <section id="skills" className="glass-card rounded-2xl p-8 sm:p-10">
              <h2 className="gradient-text mb-6 text-2xl font-bold">Skills</h2>
              <SkillsSection />
            </section>
          </AnimatedSection>

          {/* Projects */}
          <AnimatedSection delay={100}>
            <section id="projects" className="glass-card rounded-2xl p-8 sm:p-10">
              <h2 className="gradient-text mb-6 text-2xl font-bold">Projects</h2>
              <ProjectsGrid />
            </section>
          </AnimatedSection>

          {/* Contact */}
          <AnimatedSection delay={100}>
            <section id="contact" className="glass-card rounded-2xl p-8 sm:p-10">
              <h2 className="gradient-text mb-6 text-2xl font-bold">Get in Touch</h2>
              <ContactSection />
            </section>
          </AnimatedSection>

        
        </div>
      </main>

      {/* Scroll-to-top button */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-8 right-8 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_hsl(199_89%_48%/0.5)]"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
};

export default Index;