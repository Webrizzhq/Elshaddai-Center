import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Heart, Users, Home as HomeIcon, CheckCircle, ArrowRight, Phone } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Image */}
      <section className="relative gradient-full gradient-animated text-white py-16 md:py-32 overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Short-term Care for{" "}
                <span className="text-accent">Dignified Recovery</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                El Shaddai Recuperative Center provides 24/7 supervised care for
                adults recovering from illness while experiencing homelessness.
                We bridge the gap between hospital discharge and stable housing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/referrals">
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-foreground w-full sm:w-auto font-semibold"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Refer a Client
                  </Button>
                </Link>
                <Link href="/who-we-serve">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-white text-white hover:bg-white/10 font-semibold"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div>
              <img
                src="https://plus.unsplash.com/premium_photo-1663036885930-7cdd25c9c80e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGVsZGVybHklMjBjYXJlfGVufDB8fDB8fHww&auto=format&fit=crop&q=100&w=1200"
                alt="Compassionate healthcare and patient care"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6">
              <p className="text-4xl md:text-5xl font-bold text-primary mb-2">
                24/7
              </p>
              <p className="text-muted-foreground font-semibold">
                Supervised Care
              </p>
            </div>
            <div className="text-center p-6">
              <p className="text-4xl md:text-5xl font-bold text-secondary mb-2">
                100%
              </p>
              <p className="text-muted-foreground font-semibold">
                HIPAA Safe
              </p>
            </div>
            <div className="text-center p-6">
              <p className="text-4xl md:text-5xl font-bold text-accent mb-2">
                7 Days
              </p>
              <p className="text-muted-foreground font-semibold">
                Avg. Stay
              </p>
            </div>
            <div className="text-center p-6">
              <p className="text-4xl md:text-5xl font-bold text-primary mb-2">
                60 Days
              </p>
              <p className="text-muted-foreground font-semibold">
                Max Duration
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment to Care with Image */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            Our Commitment to Care
          </h2>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
            We provide comprehensive medical and facility support in a
            compassionate, non-stigmatizing environment where every person is
            treated with dignity and respect.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Dignified Care
                  </h3>
                  <p className="text-muted-foreground">
                    Safe, respectful recovery environment for adults experiencing
                    homelessness
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-secondary/10 w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-7 h-7 text-secondary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    24/7 Support
                  </h3>
                  <p className="text-muted-foreground">
                    Round-the-clock nursing checks and wellness monitoring with
                    dedicated staff
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-accent/10 w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0">
                  <HomeIcon className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Care Coordination
                  </h3>
                  <p className="text-muted-foreground">
                    Comprehensive discharge planning and housing referrals for
                    stable transitions
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/cwFODaCPmlFS.jpg"
                alt="Compassionate nursing care"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview with Images */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            Comprehensive Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow">
              <img
                src="/ZQxEhhpi0ElJ.jpg"
                alt="Health services and nursing care"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-primary mb-3">
                  Health Services
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>Nursing checks</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>Wound care</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>Medication management</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>Telehealth coordination</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow">
              <img
                src="/X13ZsDlVatDq.jpg"
                alt="Facility support and accommodations"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-secondary mb-3">
                  Facility Support
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>Safe accommodation</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>Meals & hygiene</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>Secure storage</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>Daily wellness checks</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow">
              <img
                src="/zAPzS1khFZb8.webp"
                alt="Care coordination and discharge planning"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-accent mb-3">
                  Care Coordination
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>Discharge planning</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>Housing referrals</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>Social services</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>Follow-up support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link href="/services">
              <Button size="lg" variant="outline">
                View All Services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="/J3ebQuMwlisV.jpg"
                alt="Community support and diversity"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Who We Serve
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                El Shaddai Recuperative Center serves adults experiencing
                homelessness who are recovering from acute medical conditions
                and need short-term, supervised care.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">
                      Recent Hospital Discharge
                    </p>
                    <p className="text-muted-foreground text-sm">
                      Referred from hospital or clinic for recuperative care
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">
                      MHCP Eligible
                    </p>
                    <p className="text-muted-foreground text-sm">
                      Minnesota Health Care Programs coverage required
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">
                      Experiencing Homelessness
                    </p>
                    <p className="text-muted-foreground text-sm">
                      Unhoused or lacking stable housing
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">
                      Medical Care Needs
                    </p>
                    <p className="text-muted-foreground text-sm">
                      Physical health condition requiring supervised care
                    </p>
                  </div>
                </div>
              </div>

              <Link href="/who-we-serve">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Learn About Eligibility
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Care Journey */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
            Your Care Journey
          </h2>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
            From hospital discharge to stable housing, we support every step of
            your recovery and transition.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-xl p-8 border border-border">
              <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Hospital Referral
              </h3>
              <p className="text-muted-foreground">
                Your healthcare provider identifies you would benefit from
                recuperative care and submits a referral.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Admission & Care
              </h3>
              <p className="text-muted-foreground">
                You're admitted directly from the hospital and receive
                comprehensive health assessment and care planning.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Discharge & Transition
              </h3>
              <p className="text-muted-foreground">
                We plan your transition to stable housing with ongoing support
                and community resource connections.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link href="/care-journey">
              <Button size="lg" variant="outline">
                Explore the Full Journey
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose El Shaddai with Image */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Why Choose El Shaddai?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We combine clinical excellence with compassionate care, creating
                a supportive environment where recovery is possible.
              </p>

              <div className="space-y-4">
                <div className="flex gap-4 p-4 bg-primary/5 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">
                      Licensed Healthcare Professionals
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Experienced nurses and care coordinators
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-secondary/5 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">
                      HIPAA Compliant & Secure
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Your privacy and confidentiality protected
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-accent/5 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">
                      MHCP Enrolled Provider
                    </p>
                    <p className="text-sm text-muted-foreground">
                      No out-of-pocket costs for eligible members
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-primary/5 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">
                      Multidisciplinary Team
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Nurses, social workers, and case managers
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/NllxeUG0dfMZ.jpg"
                alt="Professional healthcare team"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Admissions Process */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            Simple Admission Process
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            <div className="bg-white rounded-xl p-8 border border-border">
              <div className="flex gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Submit Referral
                </h3>
              </div>
              <p className="text-muted-foreground">
                Healthcare provider submits referral with medical information
                and MHCP eligibility verification.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <div className="flex gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Get Admitted
                </h3>
              </div>
              <p className="text-muted-foreground">
                Admitted directly from hospital with comprehensive assessment
                and individualized care plan development.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <div className="flex gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Receive Care
                </h3>
              </div>
              <p className="text-muted-foreground">
                24/7 nursing support, medications, meals, and wellness checks
                throughout your stay.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <div className="flex gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  4
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Transition Home
                </h3>
              </div>
              <p className="text-muted-foreground">
                Discharge planning and housing referrals to support your
                transition to stable living.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link href="/admissions">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Learn About Admissions
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Refer or Learn More?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Contact us today to discuss how El Shaddai can support your
              clients or patients in their recovery journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/referrals">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-foreground w-full sm:w-auto"
                >
                  Submit a Referral
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 w-full sm:w-auto"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Bar */}
      <section className="py-8 bg-foreground text-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <p className="font-semibold mb-1">24/7 Phone Line</p>
              <a
                href="tel:651-621-9300"
                className="text-accent hover:underline text-lg"
              >
                651-621-9300
              </a>
            </div>
            <div>
              <p className="font-semibold mb-1">Location</p>
              <p className="text-background/80">
                152 Page St W, St Paul, MN 55107
              </p>
            </div>
            <div>
              <p className="font-semibold mb-1">Email</p>
              <a
                href="mailto:info@elshaddaicenter.org"
                className="text-accent hover:underline"
              >
                info@elshaddaicenter.org
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
