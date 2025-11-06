import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero with Image */}
      <section className="gradient-full gradient-animated text-white py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Contact Us
              </h1>
              <p className="text-xl text-white/90">
                Get in touch with El Shaddai Recuperative Center. We're here to
                answer your questions and discuss how we can help.
              </p>
            </div>
            <div>
              <img
                src="/cwFODaCPmlFS.jpg"
                alt="Contact our team"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-12">
                Get in Touch
              </h2>

              <div className="space-y-8">
                {/* Address */}
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      Address
                    </h3>
                    <p className="text-muted-foreground text-lg">
                      152 Page St W<br />
                      St Paul, MN 55107
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      Phone
                    </h3>
                    <a
                      href="tel:651-621-9300"
                      className="text-primary hover:underline text-lg font-semibold"
                    >
                      651-621-9300
                    </a>
                    <p className="text-muted-foreground text-sm mt-1">
                      Available 24/7
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      Email
                    </h3>
                    <a
                      href="mailto:info@elshaddaicenter.org"
                      className="text-primary hover:underline text-lg"
                    >
                      info@elshaddaicenter.org
                    </a>
                    <p className="text-muted-foreground text-sm mt-1">
                      Referrals: referrals@elshaddaicenter.org
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      Hours
                    </h3>
                    <p className="text-muted-foreground text-lg">
                      24/7 Care Available
                    </p>
                    <p className="text-muted-foreground text-sm mt-1">
                      Call anytime for referrals or questions
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-12 space-y-3">
                <a href="tel:651-621-9300">
                  <Button
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90"
                  >
                    Call Now
                  </Button>
                </a>
                <a href="mailto:referrals@elshaddaicenter.org">
                  <Button size="lg" variant="outline" className="w-full">
                    Submit Referral
                  </Button>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-8">
                Send a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="(651) 621-9300"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="How can we help?"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Your message..."
                  />
                </div>

                {/* Privacy Notice */}
                <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                  <p className="text-sm text-foreground">
                    <strong>Privacy Notice:</strong> Your information is
                    protected under HIPAA. We will only use your contact
                    information to respond to your inquiry.
                  </p>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-white"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>

                {/* Success Message */}
                {submitted && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-800 font-semibold">
                      Thank you! Your message has been sent. We'll get back to
                      you soon.
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Our Location
          </h2>

          <div className="max-w-4xl mx-auto bg-white rounded-xl overflow-hidden border border-border shadow-lg">
            <div className="aspect-video bg-muted flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <p className="text-muted-foreground font-semibold">
                  152 Page St W, St Paul, MN 55107
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Interactive map coming soon
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Frequently Asked Questions
          </h2>

          <div className="max-w-3xl space-y-6">
            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-3">
                What are your hours?
              </h3>
              <p className="text-muted-foreground">
                We are available 24/7 for referrals, admissions, and emergency
                needs. Call 651-621-9300 anytime.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-3">
                How do I submit a referral?
              </h3>
              <p className="text-muted-foreground">
                Call us at 651-621-9300, email referrals@elshaddaicenter.org,
                or use our online referral form. We can also discuss your
                patient's needs directly.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-3">
                Do you accept walk-ins?
              </h3>
              <p className="text-muted-foreground">
                Admissions are by referral only from hospitals or clinics. If
                you need care, please contact your healthcare provider or call
                us for guidance.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-3">
                Can I visit someone at the facility?
              </h3>
              <p className="text-muted-foreground">
                Yes, we welcome visitors. Please call ahead to arrange a visit
                time that works with the resident's care schedule.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
