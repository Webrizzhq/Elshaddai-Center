import { CheckCircle, Users, MapPin } from "lucide-react";

export default function WhoWeServe() {
  const eligibility = [
    "MHCP (Minnesota Health Care Programs) member",
    "Currently experiencing homelessness or unhoused",
    "Have a physical medical condition requiring care",
    "Referred by a hospital or clinic provider",
    "Able to benefit from short-term recuperative care",
    "Medical needs can be met at our facility",
  ];

  const journey = [
    {
      step: "1",
      title: "Hospital Referral",
      description:
        "A hospital or clinic provider identifies the need for recuperative care and submits a referral order",
    },
    {
      step: "2",
      title: "Intake & Assessment",
      description:
        "Client completes initial assessment, health evaluation, and individualized care plan development",
    },
    {
      step: "3",
      title: "Admission",
      description:
        "Client is admitted to our facility with all necessary belongings and receives orientation",
    },
    {
      step: "4",
      title: "Recovery Care",
      description:
        "24/7 supervised care including nursing checks, medications, meals, and wellness support",
    },
    {
      step: "5",
      title: "Discharge Planning",
      description:
        "Care coordination team works with client on housing options and social service referrals",
    },
    {
      step: "6",
      title: "Transition",
      description:
        "Client transitions to stable housing or appropriate next level of care with follow-up support",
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
                Who We Serve
              </h1>
              <p className="text-xl text-white/90">
                El Shaddai Recuperative Center serves MHCP-eligible adults
                experiencing homelessness who need short-term medical care and
                support to recover from acute illness or hospitalization.
              </p>
            </div>
            <div>
              <img
                src="/3xbbBhACR9m5.jpg"
                alt="Community health and support"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility Criteria with Image */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-12">
                Eligibility Criteria
              </h2>

              <div className="space-y-4">
                {eligibility.map((criterion, idx) => (
                  <div
                    key={idx}
                    className="flex gap-4 p-6 bg-background rounded-lg border border-border hover:shadow-md transition-shadow"
                  >
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-lg text-foreground">{criterion}</p>
                  </div>
                ))}

                <div className="mt-8 p-8 bg-accent/10 rounded-lg border border-accent/20">
                  <p className="text-foreground leading-relaxed">
                    <strong>Important:</strong> Clients must meet ALL eligibility
                    criteria, and our facility must be able to meet their specific
                    medical needs. Referrals are submitted by hospitals and clinics,
                    and clients are typically admitted directly from the hospital.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/TzKLupJ4Fa17.webp"
                alt="Recovery and wellness center"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Client Journey */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Your Recovery Journey
          </h2>

          <div className="max-w-5xl mx-auto">
            {/* Desktop Timeline */}
            <div className="hidden md:block">
              <div className="space-y-8">
                {journey.map((item, idx) => (
                  <div key={idx} className="flex gap-8">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                        {item.step}
                      </div>
                      {idx < journey.length - 1 && (
                        <div className="w-1 h-16 bg-primary/30 mt-2"></div>
                      )}
                    </div>
                    <div className="pb-8">
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-lg">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Timeline */}
            <div className="md:hidden space-y-6">
              {journey.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-lg border border-border"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold text-foreground">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Typical Stay Duration */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Typical Stay Duration
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Most clients stay at El Shaddai for approximately one week or
                less, though stays can be extended up to 60 days if medically
                necessary. The length of stay depends on the individual's
                recovery progress and medical needs.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Users className="w-6 h-6 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Individualized Care Plans
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      Each client receives a personalized care plan based on
                      their medical needs
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Discharge Planning
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      We begin planning for housing and community integration
                      from day one
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/ekGUsngKLP3O.jpg"
                alt="Typical recovery duration"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
