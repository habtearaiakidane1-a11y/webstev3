import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Send, Phone, Mail, MapPin, Clock } from "lucide-react";

const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const subject = encodeURIComponent(`New Contact Request from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nAddress/Area: ${formData.address}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:info@thecleancornerr.com?subject=${subject}&body=${body}`;

    setTimeout(() => {
      toast({
        title: "Opening your email app...",
        description: "Your message is ready to send to The Clean Corner!",
      });
      setFormData({ name: "", email: "", phone: "", address: "", message: "" });
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Get in <span className="text-gradient">Touch</span>
        </h2>
        <p className="text-muted-foreground text-center text-lg mb-16 max-w-2xl mx-auto">
          Have a question or ready to book? We'd love to hear from you — reach out and we'll get back to you fast.
        </p>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-3">Contact Information</h3>
              <p className="text-muted-foreground">
                Call, email, or send us a message below. We're here to help you get your home sparkling clean.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="tel:3435002280"
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Call or Text Us</p>
                  <p className="font-semibold text-foreground">343-500-2280</p>
                  <p className="text-xs text-primary">Tap to call</p>
                </div>
              </a>

              <a
                href="mailto:info@thecleancornerr.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email Us</p>
                  <p className="font-semibold text-foreground">info@thecleancornerr.com</p>
                  <p className="text-xs text-primary">Tap to email</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Service Area</p>
                  <p className="font-semibold text-foreground">Ottawa & Surrounding Areas</p>
                  <p className="text-xs text-muted-foreground">Gatineau, Kanata, Barrhaven & more</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Response Time</p>
                  <p className="font-semibold text-foreground">Within 24 Hours</p>
                  <p className="text-xs text-muted-foreground">Mon – Sat, 8am – 7pm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 p-8 rounded-2xl bg-card border border-border shadow-lg"
          >
            <h3 className="text-xl font-bold mb-2">Send Us a Message</h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  placeholder="Jane Smith"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="613-555-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-secondary/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="jane@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-secondary/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address / Neighbourhood</Label>
              <Input
                id="address"
                placeholder="e.g. Barrhaven, Kanata, Downtown..."
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="bg-secondary/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Tell us about your home, bedrooms, bathrooms, any special requests..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                required
                className="bg-secondary/50 resize-none"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full text-lg py-6 glow-primary hover:scale-105 transition-transform"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Opening email..." : (
                <span className="flex items-center gap-2">Send Message <Send className="w-5 h-5" /></span>
              )}
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              This will open your email app with your message pre-filled.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
