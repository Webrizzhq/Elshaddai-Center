import { FileText, Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Referrals() {
  const referralSteps = [
    {
      step: "1",
      title: "Identify Need",
      description:
        "Hospital or clinic provider identifies a patient who meets recuperative care eligibility criteria",
    },
    {
      step: "2",
      title: "Complete Referral",
      description:
        "Provider submits referral order with patient medical information and discharge plan",
    },
    {
      step: "3",
      title: "Verification",
      description:
        "El Shaddai verifies MHCP eligibility and confirms facility can meet patient's medical needs",
    },
    {
      step: "4",
      title: "Admission",
      description:
        "Patient is admitted directly from hospital or clinic with all necessary documentation",
    },
  ];

  const eligibilityChecklist = [
    "MHCP member (Minnesota Health Care Programs)",
    "Currently experiencing homelessness or unhoused",
    "Physical medical condition requiring care",
    "Referred by hospital or clinic provider",
    "Able to benefit from short-term recuperative care",
    "Medical needs can be met at our facility",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-full gradient-animated text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Refer a Client
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            If you work at a hospital or clinic and have a patient who needs
            recuperative care, we're here to help. Learn how to submit a
            referral.
          </p>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-12 bg-primary text-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <Phone className="w-6 h-6 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Call Us</h3>
                <a href="tel:651-621-9300" className="hover:text-accent">
                  651-621-9300
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="w-6 h-6 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <a
                  href="mailto:referrals@elshaddaicenter.org"
                  className="hover:text-accent"
                >
                  referrals@elshaddaicenter.org
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="w-6 h-6 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Visit</h3>
                <p>152 Page St W, St Paul, MN 55107</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Referral Process */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            How the Referral Process Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {referralSteps.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-accent/10 rounded-lg p-8 border border-accent/20">
            <p className="text-foreground leading-relaxed">
              <strong>Direct Admission:</strong> Patients are typically admitted
              directly from the hospital or clinic to El Shaddai Recuperative
              Center. We do not require advance scheduling—referrals can be
              submitted immediately when the need is identified.
            </p>
          </div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Eligibility Checklist
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
            Before submitting a referral, ensure your patient meets all of the
            following criteria:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
            {eligibilityChecklist.map((criterion, idx) => (
              <div
                key={idx}
                className="flex gap-3 p-4 bg-white rounded-lg border border-border"
              >
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-foreground">{criterion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Required Information */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Information Needed for Referral
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-primary mb-6">
                Patient Information
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span className="text-foreground">Full name and DOB</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span className="text-foreground">MHCP member ID</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span className="text-foreground">Contact information</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span className="text-foreground">Insurance information</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span className="text-foreground">
                    Current housing status
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-secondary mb-6">
                Medical Information
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span className="text-foreground">Diagnosis & ICD-10 code</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span className="text-foreground">
                    Current medications & doses
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span className="text-foreground">Allergies</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span className="text-foreground">Care needs & restrictions</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span className="text-foreground">Discharge summary</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Documents & Forms */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Referral Forms & Documents
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
            Download the forms below to submit a referral. You can also call us
            at 651-621-9300 to discuss your patient's needs.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-shadow">
              <div className="flex gap-4 mb-4">
                <FileText className="w-8 h-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    Referral Form
                  </h3>
                  <p className="text-sm text-muted-foreground">PDF</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                Standard referral form for hospitals and clinics to submit
                patient information.
              </p>
              <Button variant="outline" className="w-full">
                Download Form
              </Button>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-shadow">
              <div className="flex gap-4 mb-4">
                <FileText className="w-8 h-8 text-secondary flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    Eligibility Verification
                  </h3>
                  <p className="text-sm text-muted-foreground">PDF</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                Checklist to verify patient meets all recuperative care
                eligibility criteria.
              </p>
              <Button variant="outline" className="w-full">
                Download Form
              </Button>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-shadow">
              <div className="flex gap-4 mb-4">
                <FileText className="w-8 h-8 text-accent flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    Discharge Summary
                  </h3>
                  <p className="text-sm text-muted-foreground">PDF</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                Template for hospital discharge summary with key medical
                information.
              </p>
              <Button variant="outline" className="w-full">
                Download Form
              </Button>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-shadow">
              <div className="flex gap-4 mb-4">
                <FileText className="w-8 h-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    Case Manager Guide
                  </h3>
                  <p className="text-sm text-muted-foreground">PDF</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                Instructions for case managers on submitting referrals and
                supporting patient transitions.
              </p>
              <Button variant="outline" className="w-full">
                Download Guide
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">
            Ready to Refer?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contact us today with your patient's information. We're available
            24/7 to discuss referrals and answer questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:651-621-9300">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Call 651-621-9300
              </Button>
            </a>
            <a href="mailto:referrals@elshaddaicenter.org">
              <Button size="lg" variant="outline">
                Email Referral
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
