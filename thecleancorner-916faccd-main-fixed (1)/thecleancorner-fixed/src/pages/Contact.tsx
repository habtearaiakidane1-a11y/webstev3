import logo from "@/assets/logo.png";
import { Link } from "react-router-dom";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { Sparkles } from "lucide-react";

const Contact = () => {
  return (
    <main className="min-h-screen bg-background">
      {/* Nav */}
      <div className="w-full bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-20">
        <div className="container mx-auto px-6 flex items-center justify-between h-16">
          <Link to="/" aria-label="Go to homepage" className="flex items-center gap-3">
            <img src={logo} alt="The Clean Corner Logo" className="w-12 h-12 object-contain" />
            <span className="font-bold text-lg text-foreground hidden sm:block" style={{ fontFamily: "'Playfair Display', serif" }}>
              The Clean Corner
            </span>
          </Link>
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-16 md:py-20">
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">We'd Love to Hear From You</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Contact <span className="text-gradient">Us</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Questions, quotes, or just want to say hi — we're here and ready to help.
          </p>
        </div>
      </div>

      <ContactSection />
      <Footer />
    </main>
  );
};

export default Contact;
