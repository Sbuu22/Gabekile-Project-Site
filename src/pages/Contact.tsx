import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Printer, Send, Clock } from "lucide-react";
import Layout from "@/components/Layout";
import { toast } from "@/components/ui/sonner";

import heroImg from "@/assets/hero-construction.jpg";
const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
  phone?: string;
  subject?: string;
};

const initialFormState = { name: "", email: "", phone: "", subject: "", message: "" };

const Contact = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const validateForm = (data: typeof initialFormState): FormErrors => {
    const validationErrors: FormErrors = {};

    if (!data.name.trim()) {
      validationErrors.name = "Please enter your full name.";
    }

    if (!data.email.trim()) {
      validationErrors.email = "Please enter a valid email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      validationErrors.email = "Please enter a valid email address.";
    }

    if (!data.message.trim()) {
      validationErrors.message = "Please enter your message.";
    }

    return validationErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("idle");
    setStatusMessage(null);

    if (honeypot.trim()) {
      setStatus("error");
      setStatusMessage("Spam protection triggered. Please submit the form normally.");
      return;
    }

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setStatusMessage("Please fix the highlighted fields and try again.");
      return;
    }

    if (!endpoint) {
      setStatus("error");
      setStatusMessage("Contact form is not configured. Please set the submission endpoint.");
      toast.error("Contact form is not configured. Please contact the site owner.");
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          source: "Gabekile Projects website",
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        const message = (result && (result.error || result.message)) || response.statusText || "Submission failed.";
        throw new Error(message);
      }

      setFormData(initialFormState);
      setStatus("success");
      setStatusMessage("Thank you! Your message has been sent successfully.");
      toast.success("Message sent! We'll get back to you shortly.");
    } catch (error) {
      setStatus("error");
      setStatusMessage("Unable to send your message. Please try again later.");
      toast.error("Unable to send message. Please try again later.");
      console.error("Contact form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <main className="bg-brand-dark relative min-h-[80vh]">
        {/* Hero strip with image */}
        <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden">
          <div className="absolute inset-0">
            <img src={heroImg} alt="Construction site" className="w-full h-full object-cover" width={1920} height={1080} />
            <div className="absolute inset-0 bg-brand-dark/90" />
            <div className="absolute inset-0 blueprint-grid" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-8 sm:mb-12">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 bg-brand-yellow/10 border border-brand-yellow/20 rounded-full px-4 py-1.5 mb-4"
              >
                <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse" />
                <span className="text-brand-yellow text-xs sm:text-sm font-medium">GET IN TOUCH</span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mb-3 font-montserrat"
              >
                Contact Us
              </motion.h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "80px" }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="h-[3px] bg-gradient-to-r from-brand-yellow to-brand-accent mx-auto mb-3"
              />
              <p className="text-primary-foreground/60 text-base sm:text-lg max-w-[500px] mx-auto">We are ready to bring your project to life.</p>
            </div>

            {/* Grid */}
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-[1100px] mx-auto">
              {/* Info Card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-primary-foreground/5 backdrop-blur-sm text-primary-foreground p-6 sm:p-8 lg:p-10 rounded-2xl border border-primary-foreground/10"
              >
                <h2 className="text-xl sm:text-2xl font-bold text-primary-foreground mb-2 font-montserrat">Get In Touch</h2>
                <p className="text-primary-foreground/50 mb-6 sm:mb-8 text-sm sm:text-base">Have a project in mind? Reach out to our expert team for inquiries on building and engineering services.</p>

                <div className="space-y-4 sm:space-y-5">
                  {[
                    { icon: MapPin, title: "Our Office", detail: "30 Outenique, White River, 1240" },
                    { icon: Phone, title: "Call Us", detail: "+27 79 515 7458" },
                    { icon: Mail, title: "Email Us", detail: "info@gabekilepro.co.za" },
                    { icon: Printer, title: "Fax No", detail: "086 693 1652" },
                    { icon: Clock, title: "Working Hours", detail: "Mon - Fri: 7:30 AM - 5:00 PM" },
                  ].map(({ icon: Icon, title, detail }) => (
                    <div key={title} className="flex gap-3 sm:gap-4 items-start">
                      <div className="w-10 h-10 rounded-xl bg-brand-yellow/10 flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-brand-yellow" />
                      </div>
                      <div className="min-w-0 pt-0.5">
                        <h3 className="font-semibold text-sm sm:text-base">{title}</h3>
                        <p className="text-primary-foreground/50 text-sm break-all">{detail}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 sm:mt-8 pt-5 border-t border-primary-foreground/10">
                  <h3 className="font-semibold text-sm mb-2 font-montserrat text-primary-foreground/70">Affiliation Numbers</h3>
                  <p className="text-primary-foreground/40 text-xs break-all leading-relaxed">
                    MAA0765334 — 4000006057 — 10240842 — 82783633425 — 990001490827
                  </p>
                </div>
              </motion.div>

              {/* Form Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card p-6 sm:p-8 lg:p-10 rounded-2xl shadow-xl"
              >
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div style={{ display: "none" }}>
                    <label htmlFor="contact-bot-field">Leave this field empty</label>
                    <input
                      id="contact-bot-field"
                      name="bot-field"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      autoComplete="off"
                      tabIndex={-1}
                    />
                  </div>
                  {statusMessage ? (
                    <div className={`rounded-xl px-4 py-3 text-sm ${status === "success" ? "bg-emerald-500/10 text-emerald-200 border border-emerald-500/20" : "bg-rose-500/10 text-rose-200 border border-rose-500/20"}`}>
                      {statusMessage}
                    </div>
                  ) : null}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-foreground mb-1.5 text-sm">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:border-brand-accent transition-all text-sm"
                      />
                      {errors.name ? <p id="name-error" className="mt-2 text-xs text-rose-400">{errors.name}</p> : null}
                    </div>
                    <div>
                      <label className="block font-semibold text-foreground mb-1.5 text-sm">Phone</label>
                      <input
                        type="tel"
                        placeholder="+27 XX XXX XXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:border-brand-accent transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-foreground mb-1.5 text-sm">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:border-brand-accent transition-all text-sm"
                    />
                    {errors.email ? <p id="email-error" className="mt-2 text-xs text-rose-400">{errors.email}</p> : null}
                  </div>
                  <div>
                    <label className="block font-semibold text-foreground mb-1.5 text-sm">Subject</label>
                    <input
                      type="text"
                      placeholder="e.g. Project enquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:border-brand-accent transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-foreground mb-1.5 text-sm">Message</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us about your project..."
                      value={formData.message}
                      onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-border rounded-lg bg-background text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:border-brand-accent transition-all text-sm"
                    />
                    {errors.message ? <p id="message-error" className="mt-2 text-xs text-rose-400">{errors.message}</p> : null}
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-yellow text-brand-dark py-3 sm:py-3.5 rounded-lg font-bold uppercase tracking-wide hover:bg-brand-accent hover:text-primary-foreground transition-all disabled:cursor-not-allowed disabled:opacity-60 text-sm sm:text-base inline-flex items-center justify-center gap-2 hover:shadow-lg"
                  >
                    <Send size={16} />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="px-4 lg:px-8 pb-12 sm:pb-16 relative z-[2]">
          <div className="max-w-[1100px] mx-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.627725916053!2d30.983933315025785!3d-25.48512134267425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1fa2789139f3c7e7%3A0x1c8b3d68f23f2f0!2sWhite%20River!5e0!3m2!1sen!2sza!4v1636545224357!5m2!1sen!2sza"
              width="100%"
              height="350"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-2xl shadow-xl block w-full sm:h-[400px]"
              title="Gabekile Projects location"
            />
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default Contact;
