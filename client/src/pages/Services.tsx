import { Heart, Home, Users, Stethoscope, Pill, Phone } from "lucide-react";

export default function Services() {
  const healthServices = [
    {
      icon: Stethoscope,
      title: "Nursing Checks",
      description: "Regular in-person wellness checks at least once every 24 hours",
    },
    {
      icon: Pill,
      title: "Medication Management",
      description:
        "Safe medication administration and management under professional supervision",
    },
    {
      icon: Heart,
      title: "Wound Care",
      description:
        "Professional wound dressing, cleaning, and monitoring for healing",
    },
    {
      icon: Phone,
      title: "Telehealth Coordination",
      description:
        "Coordination of virtual medical appointments and specialist consultations",
    },
  ];

  const facilityServices = [
    "Safe, private accommodation with one person per room recommended",
    "Three nutritious meals daily plus snacks",
    "Hygiene amenities including shower facilities and toiletries",
    "Secure storage for personal belongings",
    "Clean, maintained living environment",
    "24/7 on-site staff presence",
    "Laundry services",
    "Comfortable common areas",
  ];

  const careCoordinationServices = [
    {
      title: "Discharge Planning",
      description:
        "Comprehensive planning for safe transition from our facility to next level of care or housing",
    },
    {
      title: "Housing Referrals",
      description:
        "Connection to housing resources and support for finding stable living situations",
    },
    {
      title: "Social Services Coordination",
      description:
        "Referrals to community resources including mental health services, substance use support, and benefits assistance",
    },
    {
      title: "Follow-up Scheduling",
      description:
        "Assistance scheduling follow-up medical appointments and ensuring continuity of care",
    },
    {
      title: "Case Management",
      description:
        "Dedicated case manager support to coordinate all aspects of recovery and transition planning",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero with Image */}
      <section className="gradient-full gradient-animated text-white py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Our Services
              </h1>
              <p className="text-xl text-white/90">
                Comprehensive medical, facility, and care coordination services
                designed to support recovery and successful transition to stable
                housing.
              </p>
            </div>
            <div>
              <img
                src="/ZQxEhhpi0ElJ.jpg"
                alt="Healthcare services"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Health Services */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Health Services
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
            Our health services are provided by licensed healthcare professionals
            including registered nurses, licensed practical nurses, and advanced
            practice providers. All services are delivered under professional
            medical oversight.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {healthServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-shadow"
                >
                  <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-8 bg-primary/5 rounded-lg border border-primary/20">
            <p className="text-foreground leading-relaxed">
              <strong>Bundled Rate:</strong> Health services are provided at a
              bundled rate of $300 per day, which includes all nursing care,
              medication management, and medical oversight.
            </p>
          </div>
        </div>
      </section>

      {/* Facility Services */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Facility Support
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
            We provide a safe, clean, and supportive residential environment that
            meets all basic needs while clients focus on recovery.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {facilityServices.map((service, idx) => (
              <div
                key={idx}
                className="flex gap-4 p-6 bg-white rounded-lg border border-border"
              >
                <Home className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                <p className="text-foreground">{service}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-accent/10 rounded-lg border border-accent/20">
            <p className="text-foreground leading-relaxed">
              <strong>Room & Board Rate:</strong> Facility services are provided
              at $34 per day, which includes accommodation, meals, hygiene
              amenities, and daily wellness checks.
            </p>
          </div>
        </div>
      </section>

      {/* Care Coordination */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Care Coordination
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
            Our care coordination team ensures a smooth transition from hospital
            care to stable housing and community integration. We begin discharge
            planning from the moment of admission.
          </p>

          <div className="space-y-6">
            {careCoordinationServices.map((service, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-4">
                  <Users className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Levels */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Who Provides These Services?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-primary mb-6">
                In-House Services
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Registered Nurses (RN)
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Licensed Practical Nurses (LPN)
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">Case Managers</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">Social Workers</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Community Health Workers
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-secondary mb-6">
                Medical Oversight
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">Physicians</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Nurse Practitioners
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Physician Assistants
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Clinical Nurse Specialists
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 p-8 bg-secondary/10 rounded-lg border border-secondary/20 max-w-4xl mx-auto">
            <p className="text-foreground leading-relaxed">
              <strong>Professional Standards:</strong> All healthcare
              professionals work within their scope of practice and professional
              licensure. Our facility maintains partnerships with qualified
              healthcare providers to ensure comprehensive medical oversight.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
