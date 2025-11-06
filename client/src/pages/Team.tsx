import { Users, Heart, Stethoscope, Briefcase } from "lucide-react";

export default function Team() {
  const staffRoles = [
    {
      icon: Stethoscope,
      title: "Medical Director",
      description:
        "Physician, Nurse Practitioner, Physician Assistant, or Clinical Nurse Specialist providing medical oversight and supervision of all health services",
    },
    {
      icon: Heart,
      title: "Registered Nurses (RN)",
      description:
        "Licensed nurses providing daily nursing care, medication management, wound care, and health monitoring",
    },
    {
      icon: Heart,
      title: "Licensed Practical Nurses (LPN)",
      description:
        "Licensed nurses assisting with patient care, medication administration, and daily wellness checks under RN supervision",
    },
    {
      icon: Users,
      title: "Case Managers",
      description:
        "Social Workers or RNs coordinating care, discharge planning, and connections to community resources",
    },
    {
      icon: Briefcase,
      title: "Social Workers",
      description:
        "Professional social workers providing counseling, resource navigation, and support for housing and social services",
    },
    {
      icon: Users,
      title: "Community Health Workers",
      description:
        "Trained professionals providing cultural support, health education, and community connections",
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
                Our Team
              </h1>
              <p className="text-xl text-white/90">
                A dedicated, multidisciplinary team of healthcare professionals
                committed to providing compassionate, dignified care 24/7.
              </p>
            </div>
            <div>
              <img
                src="/NllxeUG0dfMZ.jpg"
                alt="Professional healthcare team"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Overview */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            24/7 Care Model
          </h2>

          <div className="max-w-4xl">
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              El Shaddai Recuperative Center operates under a 24/7 care model,
              ensuring that qualified staff members are always present to support
              residents. Our team includes licensed healthcare professionals,
              case managers, and support staff working collaboratively to provide
              comprehensive care.
            </p>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 mb-12">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Our Approach
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Patient-centered care focused on individual needs and goals
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Multidisciplinary team collaboration for comprehensive support
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Dignity and respect for all individuals regardless of housing
                    status
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Evidence-based practices and professional standards
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Continuous staff training and professional development
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Staff Roles */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Multidisciplinary Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {staffRoles.map((role, idx) => {
              const Icon = role.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-shadow"
                >
                  <div className="flex gap-4 mb-4">
                    <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">
                      {role.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {role.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Professional Qualifications
          </h2>

          <div className="max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-8 border border-border">
                <h3 className="text-2xl font-bold text-primary mb-6">
                  Licensing & Credentials
                </h3>
                <ul className="space-y-3">
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      All healthcare professionals are licensed and credentialed
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Nurses work under professional licensure (RN/LPN)
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Social workers meet state licensure requirements
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Medical director is an advanced practice provider
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-8 border border-border">
                <h3 className="text-2xl font-bold text-secondary mb-6">
                  Ongoing Training
                </h3>
                <ul className="space-y-3">
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Continuing education and professional development
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Trauma-informed care training
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Cultural competency and diversity training
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Infection control and safety protocols
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Leadership
          </h2>

          <div className="max-w-2xl bg-white rounded-xl p-8 border border-border">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Mohamed Musse
            </h3>
            <p className="text-lg text-primary font-semibold mb-4">
              Program Director
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Mohamed Musse leads El Shaddai Recuperative Center with a
              commitment to providing dignified, compassionate care to adults
              experiencing homelessness. With extensive experience in healthcare
              and community services, Mohamed oversees all operations and ensures
              our team maintains the highest standards of care.
            </p>
            <div className="space-y-2 text-muted-foreground">
              <p>
                <strong>Contact:</strong> 651-621-9300
              </p>
              <p>
                <strong>Email:</strong> director@elshaddaicenter.org
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Our Commitment to Excellence
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-8 border border-border text-center">
              <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                Compassionate Care
              </h3>
              <p className="text-muted-foreground">
                We treat every person with dignity, respect, and compassion
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border text-center">
              <Stethoscope className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                Clinical Excellence
              </h3>
              <p className="text-muted-foreground">
                Evidence-based practices and professional standards guide our work
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border text-center">
              <Users className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                Collaboration
              </h3>
              <p className="text-muted-foreground">
                Our multidisciplinary team works together for your best outcomes
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
