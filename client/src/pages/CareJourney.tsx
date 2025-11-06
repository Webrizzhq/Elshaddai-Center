import { ArrowRight } from "lucide-react";

export default function CareJourney() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-full gradient-animated text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Your Care Journey
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            From hospital discharge to stable housing, we support every step of
            your recovery and transition.
          </p>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {/* Desktop Timeline */}
            <div className="hidden md:block">
              <div className="space-y-12">
                {/* Stage 1 */}
                <div className="flex gap-8">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl">
                      1
                    </div>
                    <div className="w-1 h-24 bg-primary/30 mt-4"></div>
                  </div>
                  <div className="pb-12">
                    <h3 className="text-3xl font-bold text-foreground mb-2">
                      Hospital Referral
                    </h3>
                    <p className="text-lg text-muted-foreground mb-4">
                      Your healthcare provider identifies that you would benefit
                      from recuperative care and submits a referral to El Shaddai.
                    </p>
                    <div className="bg-background rounded-lg p-4 border border-border">
                      <p className="text-sm text-foreground">
                        <strong>What happens:</strong> Your medical information is
                        reviewed, MHCP eligibility is verified, and we confirm we
                        can meet your medical needs.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stage 2 */}
                <div className="flex gap-8">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl">
                      2
                    </div>
                    <div className="w-1 h-24 bg-primary/30 mt-4"></div>
                  </div>
                  <div className="pb-12">
                    <h3 className="text-3xl font-bold text-foreground mb-2">
                      Admission & Assessment
                    </h3>
                    <p className="text-lg text-muted-foreground mb-4">
                      You are admitted directly from the hospital to our facility.
                      Our nursing team completes a comprehensive health assessment.
                    </p>
                    <div className="bg-background rounded-lg p-4 border border-border">
                      <p className="text-sm text-foreground">
                        <strong>What happens:</strong> Initial health evaluation,
                        medication review, vital signs monitoring, and orientation
                        to the facility.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stage 3 */}
                <div className="flex gap-8">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl">
                      3
                    </div>
                    <div className="w-1 h-24 bg-primary/30 mt-4"></div>
                  </div>
                  <div className="pb-12">
                    <h3 className="text-3xl font-bold text-foreground mb-2">
                      Individualized Care Plan
                    </h3>
                    <p className="text-lg text-muted-foreground mb-4">
                      Your healthcare team develops a personalized care plan based
                      on your specific medical needs and recovery goals.
                    </p>
                    <div className="bg-background rounded-lg p-4 border border-border">
                      <p className="text-sm text-foreground">
                        <strong>What happens:</strong> Care plan creation,
                        medication management setup, nursing schedule, and goal
                        setting for your stay.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stage 4 */}
                <div className="flex gap-8">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-xl">
                      4
                    </div>
                    <div className="w-1 h-24 bg-secondary/30 mt-4"></div>
                  </div>
                  <div className="pb-12">
                    <h3 className="text-3xl font-bold text-foreground mb-2">
                      Active Recovery & Support
                    </h3>
                    <p className="text-lg text-muted-foreground mb-4">
                      You receive 24/7 supervised care with daily wellness checks,
                      medications, meals, and support from our multidisciplinary
                      team.
                    </p>
                    <div className="bg-background rounded-lg p-4 border border-border">
                      <p className="text-sm text-foreground">
                        <strong>What happens:</strong> Daily nursing care, wound
                        care if needed, medication management, meals, hygiene
                        support, and medical appointments.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stage 5 */}
                <div className="flex gap-8">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-accent text-foreground flex items-center justify-center font-bold text-xl">
                      5
                    </div>
                    <div className="w-1 h-24 bg-accent/30 mt-4"></div>
                  </div>
                  <div className="pb-12">
                    <h3 className="text-3xl font-bold text-foreground mb-2">
                      Discharge Planning
                    </h3>
                    <p className="text-lg text-muted-foreground mb-4">
                      As your health improves, we begin intensive discharge
                      planning and preparation for your transition to stable
                      housing.
                    </p>
                    <div className="bg-background rounded-lg p-4 border border-border">
                      <p className="text-sm text-foreground">
                        <strong>What happens:</strong> Housing resource
                        exploration, social service referrals, follow-up
                        appointment scheduling, and transition planning.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stage 6 */}
                <div className="flex gap-8">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl">
                      6
                    </div>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-foreground mb-2">
                      Transition to Stable Housing
                    </h3>
                    <p className="text-lg text-muted-foreground mb-4">
                      You transition from El Shaddai to stable housing or
                      appropriate next level of care with continued support and
                      follow-up.
                    </p>
                    <div className="bg-background rounded-lg p-4 border border-border">
                      <p className="text-sm text-foreground">
                        <strong>What happens:</strong> Discharge to housing,
                        follow-up appointment reminders, community resource
                        connections, and ongoing support.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Timeline */}
            <div className="md:hidden space-y-6">
              {[
                {
                  num: "1",
                  title: "Hospital Referral",
                  desc: "Your healthcare provider identifies that you would benefit from recuperative care and submits a referral.",
                },
                {
                  num: "2",
                  title: "Admission & Assessment",
                  desc: "You are admitted directly from the hospital. Our nursing team completes a comprehensive health assessment.",
                },
                {
                  num: "3",
                  title: "Individualized Care Plan",
                  desc: "Your healthcare team develops a personalized care plan based on your specific medical needs.",
                },
                {
                  num: "4",
                  title: "Active Recovery & Support",
                  desc: "You receive 24/7 supervised care with daily wellness checks, medications, and support.",
                },
                {
                  num: "5",
                  title: "Discharge Planning",
                  desc: "As your health improves, we begin intensive discharge planning and transition preparation.",
                },
                {
                  num: "6",
                  title: "Transition to Stable Housing",
                  desc: "You transition to stable housing or appropriate next level of care with continued support.",
                },
              ].map((stage, idx) => (
                <div key={idx} className="bg-white rounded-lg p-6 border border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                      {stage.num}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        {stage.title}
                      </h3>
                      <p className="text-muted-foreground">{stage.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Duration */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Timeline & Duration
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-8 border border-border text-center">
              <p className="text-5xl font-bold text-primary mb-2">1 Week</p>
              <p className="text-lg text-muted-foreground">
                Typical stay duration
              </p>
              <p className="text-sm text-muted-foreground mt-4">
                Most clients recover and transition within one week
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border text-center">
              <p className="text-5xl font-bold text-secondary mb-2">60 Days</p>
              <p className="text-lg text-muted-foreground">
                Maximum stay available
              </p>
              <p className="text-sm text-muted-foreground mt-4">
                Extended stays available if medically necessary
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border text-center">
              <p className="text-5xl font-bold text-accent mb-2">24/7</p>
              <p className="text-lg text-muted-foreground">
                Care availability
              </p>
              <p className="text-sm text-muted-foreground mt-4">
                Round-the-clock nursing support and supervision
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Support Throughout */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Support Throughout Your Journey
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-primary mb-6">
                Medical Support
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Daily nursing checks</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Medication management</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Wound care</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    Telehealth coordination
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-secondary mb-6">
                Facility Support
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Safe accommodation</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Meals & hygiene</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Secure storage</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    24/7 staff availability
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-primary mb-6">
                Care Coordination
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Discharge planning</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Housing referrals</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Social services</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Follow-up support</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-secondary mb-6">
                Emotional Support
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Compassionate care</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Dignity & respect</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Case management</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    Mental health resources
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
