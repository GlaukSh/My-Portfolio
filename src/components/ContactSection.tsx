import { useState, useRef } from "react";
import { Send, MapPin, Phone, Mail } from "lucide-react";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const isSubmittingRef = useRef(false); // Prevent multiple simultaneous requests

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent multiple simultaneous requests
    if (isSubmittingRef.current || loading) {
      return;
    }

    isSubmittingRef.current = true;
    setError("");
    setLoading(true);

    if (!formRef.current) {
      isSubmittingRef.current = false;
      setLoading(false);
      return;
    }

    try {
      // Get form data
      const formData = new FormData(formRef.current);
      const name = formData.get("name") as string;
      const email = formData.get("email") as string;
      const message = formData.get("message") as string;

      // Send email to your Python backend
      const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:5000";
      const response = await fetch(`${apiUrl}/api/send-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        formRef.current.reset();
        setTimeout(() => setSubmitted(false), 3000); // Reset submitted state after 3 seconds
      } else {
        const errorData = await response.json();
        setError(errorData.error || "Failed to send message. Please try again.");
      }
    } catch (err) {
      setError("Error sending message. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
      isSubmittingRef.current = false;
    }
  };

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {/* Info */}
      <div className="space-y-6">
        <p className="leading-relaxed text-muted-foreground">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </p>
        <div className="space-y-4">
          {[
            { icon: MapPin, text: "Prishtine, Kosovo" },
            { icon: Phone, text: "+383 (45) 254-736" },
            { icon: Mail, text: "glaukshabani7@gmail.com" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                <Icon size={15} />
              </div>
              {text}
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          disabled={loading}
          className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-primary/50 focus:shadow-[0_0_12px_hsl(199_89%_48%/0.15)] disabled:opacity-50"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          disabled={loading}
          className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-primary/50 focus:shadow-[0_0_12px_hsl(199_89%_48%/0.15)] disabled:opacity-50"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows={4}
          required
          disabled={loading}
          className="w-full resize-none rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-primary/50 focus:shadow-[0_0_12px_hsl(199_89%_48%/0.15)] disabled:opacity-50"
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button
          type="submit"
          disabled={loading || submitted}
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_hsl(199_89%_48%/0.45)] disabled:opacity-75 disabled:scale-100 disabled:cursor-not-allowed"
        >
          {loading ? "Sending..." : submitted ? "Sent! 🎉" : "Send Message"} <Send size={14} />
        </button>
      </form>
    </div>
  );
};

export default ContactSection;
