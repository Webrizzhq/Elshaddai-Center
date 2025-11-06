import { CheckCircle, AlertCircle, Package } from "lucide-react";

export default function Admissions() {
  const admissionSteps = [
    {
      step: "1",
      title: "Referral Verification",
      description:
        "We verify the referral from your hospital or clinic and confirm your MHCP eligibility",
    },
    {
      step: "2",
      title: "Medical Assessment",
      description:
        "Our nursing staff completes a comprehensive health assessment and reviews your medical history",
    },
    {
      step: "3",
      title: "Care Plan Development",
      description:
        "Your healthcare team creates an individualized care plan tailored to your specific medical needs",
    },
    {
      step: "4",
      title: "Facility Orientation",
      description:
        "You receive a tour of the facility and orientation to house rules, schedules, and available services",
    },
    {
      step: "5",
      title: "Service Initiation",
      description:
        "Your care begins immediately with 24/7 nursing support and daily wellness checks",
    },
    {
      step: "6",
      title: "Discharge Planning",
      description:
        "We begin working with you on housing options and planning for your transition to stable living",
    },
  ];

  const whatToBring = [
    "Photo ID or identification documents",
    "Insurance card (MHCP or MCO)",
    "Current medications in original bottles",
    "Medical records from hospital or clinic",
    "List of allergies and medical conditions",
    "Personal hygiene items (optional - we provide basics)",
    "Comfortable clothing appropriate for the season",
    "Any assistive devices (cane, walker, etc.)",
    "Important contact information for family or case manager",
  ];

  const houseRules = [
    "Respect the dignity and privacy of all residents and staff",
    "Maintain a clean and safe living environment",
    "Participate in daily wellness checks",
    "Follow medication schedules as prescribed",
    "Attend scheduled medical appointments",
    "No smoking inside the facility (designated outdoor area available)",
    "No weapons, drugs, or alcohol on premises",
    "Respect quiet hours (typically 10 PM - 7 AM)",
    "Participate in discharge planning and transition activities",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-full gradient-animated text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Admissions
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Learn about our admission process, what to expect when you arrive,
            and what to bring to El Shaddai Recuperative Center.
          </p>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Step-by-Step Admission Process
          </h2>

          <div className="space-y-6">
            {admissionSteps.map((item, idx) => (
              <div
                key={idx}
                className="flex gap-6 p-8 bg-white rounded-xl border border-border hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                    {item.step}
                  </div>
                </div>
                <div className="flex-grow">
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
      </section>

      {/* What to Bring */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            What to Bring
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex gap-3 mb-6">
                <Package className="w-8 h-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    Essential Items
                  </h3>
                  <p className="text-muted-foreground">
                    Please bring these items with you
                  </p>
                </div>
              </div>

              <ul className="space-y-3">
                {whatToBring.map((item, idx) => (
                  <li key={idx} className="flex gap-3 p-3 bg-white rounded-lg">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border h-fit">
              <div className="flex gap-3 mb-6">
                <AlertCircle className="w-8 h-8 text-secondary flex-shrink-0" />
                <h3 className="text-2xl font-bold text-foreground">
                  Important Notes
                </h3>
              </div>

              <ul className="space-y-4 text-foreground">
                <li>
                  <strong>Medications:</strong> Bring all current medications in
                  their original bottles. Our staff will manage medication
                  administration.
                </li>
                <li>
                  <strong>Documentation:</strong> Medical records from the
                  hospital or clinic will be transferred directly to us.
                </li>
                <li>
                  <strong>Personal Items:</strong> We provide basic hygiene items
                  and toiletries, but you may bring your own preferred items.
                </li>
                <li>
                  <strong>Valuables:</strong> We have secure storage for
                  important documents and valuables.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* House Rules */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Facility Rules & Expectations
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
            Our house rules are designed to create a safe, respectful, and
            supportive environment for all residents and staff.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {houseRules.map((rule, idx) => (
              <div
                key={idx}
                className="flex gap-4 p-6 bg-white rounded-lg border border-border"
              >
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-foreground">{rule}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-primary/5 rounded-lg border border-primary/20">
            <p className="text-foreground leading-relaxed">
              <strong>Supportive Approach:</strong> We understand that recovery
              is a process. Our staff is here to support you, and we work
              collaboratively to address any challenges that arise. If you have
              concerns about following any rules, please talk with your case
              manager or a staff member.
            </p>
          </div>
        </div>
      </section>

      {/* Daily Schedule */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Typical Daily Schedule
          </h2>

          <div className="max-w-3xl bg-white rounded-xl p-8 border border-border">
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-border">
                <span className="font-semibold text-foreground">7:00 AM</span>
                <span className="text-muted-foreground">Wake-up & breakfast</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-border">
                <span className="font-semibold text-foreground">8:00 AM</span>
                <span className="text-muted-foreground">
                  Morning wellness check & medications
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-border">
                <span className="font-semibold text-foreground">9:00 AM</span>
                <span className="text-muted-foreground">
                  Medical appointments or activities
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-border">
                <span className="font-semibold text-foreground">12:00 PM</span>
                <span className="text-muted-foreground">Lunch</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-border">
                <span className="font-semibold text-foreground">1:00 PM</span>
                <span className="text-muted-foreground">
                  Rest time & personal activities
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-border">
                <span className="font-semibold text-foreground">3:00 PM</span>
                <span className="text-muted-foreground">
                  Afternoon wellness check & medications
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-border">
                <span className="font-semibold text-foreground">5:00 PM</span>
                <span className="text-muted-foreground">Dinner</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-border">
                <span className="font-semibold text-foreground">6:00 PM</span>
                <span className="text-muted-foreground">
                  Evening activities & discharge planning
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-border">
                <span className="font-semibold text-foreground">8:00 PM</span>
                <span className="text-muted-foreground">Evening medications</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-foreground">10:00 PM</span>
                <span className="text-muted-foreground">Quiet hours begin</span>
              </div>
            </div>
          </div>

          <p className="text-muted-foreground mt-8 max-w-3xl">
            <strong>Note:</strong> Schedules may vary based on individual care
            plans and medical needs. Staff is available 24/7 for any urgent
            needs or concerns.
          </p>
        </div>
      </section>

      {/* Rights & Responsibilities */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Your Rights & Responsibilities
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-primary mb-6">Your Rights</h3>
              <ul className="space-y-3">
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Respectful, dignified treatment
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">Privacy and confidentiality</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Information about your care and treatment
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    File a grievance without retaliation
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Participate in your care planning
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-secondary mb-6">
                Your Responsibilities
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Follow your individualized care plan
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Participate in wellness checks and medications
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Respect other residents and staff
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Maintain a safe living environment
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Engage in discharge planning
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
