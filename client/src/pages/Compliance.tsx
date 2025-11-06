import { Shield, FileText, AlertCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Compliance() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-full gradient-animated text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Compliance & Privacy
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            El Shaddai Recuperative Center is committed to protecting your
            privacy and maintaining the highest standards of compliance with
            federal and state regulations.
          </p>
        </div>
      </section>

      {/* HIPAA Notice */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-4xl">
            <div className="flex gap-4 mb-8">
              <Shield className="w-8 h-8 text-primary flex-shrink-0" />
              <h2 className="text-4xl font-bold text-foreground">
                HIPAA Privacy Protection
              </h2>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 mb-8">
              <p className="text-foreground leading-relaxed mb-4">
                <strong>HIPAA Compliance:</strong> El Shaddai Recuperative Center
                is a covered entity under the Health Insurance Portability and
                Accountability Act (HIPAA). We are fully committed to protecting
                the privacy and security of your health information.
              </p>
              <p className="text-foreground leading-relaxed">
                All personal health information is kept confidential and secure.
                We do not share your information without your written consent,
                except as required by law or for your direct care.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white rounded-xl p-8 border border-border">
                <h3 className="text-2xl font-bold text-primary mb-4">
                  Your Privacy Rights
                </h3>
                <ul className="space-y-3">
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Access your health records
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Request corrections to your records
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Receive a copy of our privacy practices
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Request restrictions on use of your information
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      File a privacy complaint
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-8 border border-border">
                <h3 className="text-2xl font-bold text-secondary mb-4">
                  Information We Protect
                </h3>
                <ul className="space-y-3">
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Medical history and diagnoses
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Medications and treatment plans
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Insurance information
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Contact and demographic information
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground">
                      Any other health-related information
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <Button variant="outline" className="w-full md:w-auto">
              Download Privacy Notice (PDF)
            </Button>
          </div>
        </div>
      </section>

      {/* Grievance Procedures */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="max-w-4xl">
            <div className="flex gap-4 mb-8">
              <AlertCircle className="w-8 h-8 text-secondary flex-shrink-0" />
              <h2 className="text-4xl font-bold text-foreground">
                Grievance & Complaint Procedures
              </h2>
            </div>

            <p className="text-lg text-muted-foreground mb-12">
              We are committed to resolving any concerns or complaints you may
              have about your care or services. Here is how to file a grievance.
            </p>

            <div className="space-y-6">
              <div className="bg-white rounded-xl p-8 border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  How to File a Grievance
                </h3>
                <ol className="space-y-4">
                  <li className="flex gap-4">
                    <span className="font-bold text-primary flex-shrink-0">
                      1.
                    </span>
                    <div>
                      <p className="font-semibold text-foreground mb-1">
                        Talk to a Staff Member
                      </p>
                      <p className="text-muted-foreground">
                        Speak with any staff member you feel comfortable with
                        about your concern or complaint.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-bold text-primary flex-shrink-0">
                      2.
                    </span>
                    <div>
                      <p className="font-semibold text-foreground mb-1">
                        File a Formal Grievance
                      </p>
                      <p className="text-muted-foreground">
                        Clearly inform the staff person that you are filing a
                        formal grievance. You may request staff assistance in
                        filing.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-bold text-primary flex-shrink-0">
                      3.
                    </span>
                    <div>
                      <p className="font-semibold text-foreground mb-1">
                        Initial Response
                      </p>
                      <p className="text-muted-foreground">
                        We will acknowledge receipt of your grievance in writing
                        within 3 business days.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-bold text-primary flex-shrink-0">
                      4.
                    </span>
                    <div>
                      <p className="font-semibold text-foreground mb-1">
                        Investigation & Resolution
                      </p>
                      <p className="text-muted-foreground">
                        We will investigate your complaint and provide a written
                        response within 15 business days with our findings and
                        any corrective actions.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>

              <div className="bg-white rounded-xl p-8 border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Contact Information for Grievances
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">
                        El Shaddai Recuperative Center
                      </p>
                      <p className="text-muted-foreground">
                        651-621-9300
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Ask to speak with Mohamed Musse, Program Director
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 pt-4 border-t border-border">
                    <FileText className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">
                        Mailing Address
                      </p>
                      <p className="text-muted-foreground">
                        152 Page St W<br />
                        St Paul, MN 55107
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* External Resources */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            External Regulatory Agencies
          </h2>

          <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
            If you wish to file a complaint with a regulatory agency, you may
            contact any of the following:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">
                Minnesota Department of Human Services
              </h3>
              <p className="text-muted-foreground mb-4">
                Licensing Division
              </p>
              <p className="text-foreground font-semibold">651-431-6500</p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">
                Minnesota Board of Medical Practice
              </h3>
              <p className="text-muted-foreground mb-4">
                For physician complaints
              </p>
              <p className="text-foreground font-semibold">612-617-2130</p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">
                Minnesota Board of Nursing
              </h3>
              <p className="text-muted-foreground mb-4">
                For nursing complaints
              </p>
              <p className="text-foreground font-semibold">612-617-2182</p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">
                Minnesota Social Work Board
              </h3>
              <p className="text-muted-foreground mb-4">
                For social worker complaints
              </p>
              <p className="text-foreground font-semibold">612-617-2100</p>
            </div>
          </div>
        </div>
      </section>

      {/* Non-Discrimination */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-8">
            Non-Discrimination Policy
          </h2>

          <div className="max-w-4xl bg-white rounded-xl p-8 border border-border">
            <p className="text-lg text-foreground leading-relaxed mb-6">
              El Shaddai Recuperative Center does not discriminate based on race,
              color, national origin, sex, age, disability, or any other
              protected characteristic. We are committed to providing equitable,
              dignified care to all individuals we serve.
            </p>

            <p className="text-lg text-foreground leading-relaxed mb-6">
              We ensure that all individuals have equal access to our services
              and are treated with respect and dignity. If you believe you have
              been discriminated against, please contact us immediately at
              651-621-9300.
            </p>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
              <p className="text-foreground">
                <strong>Language Access:</strong> We provide interpretation
                services and translated materials at no cost to individuals with
                limited English proficiency. Please inform staff of your language
                needs upon admission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Compliance Documents
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-8 border border-border">
              <FileText className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                HIPAA Privacy Notice
              </h3>
              <p className="text-muted-foreground mb-4">
                Comprehensive notice of privacy practices and your rights
              </p>
              <Button variant="outline" className="w-full">
                Download PDF
              </Button>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <FileText className="w-8 h-8 text-secondary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                Grievance Policy
              </h3>
              <p className="text-muted-foreground mb-4">
                Complete grievance procedures and complaint resolution process
              </p>
              <Button variant="outline" className="w-full">
                Download PDF
              </Button>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <FileText className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                Non-Discrimination Notice
              </h3>
              <p className="text-muted-foreground mb-4">
                Our commitment to equal access and treatment for all
              </p>
              <Button variant="outline" className="w-full">
                Download PDF
              </Button>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <FileText className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                Patient Rights
              </h3>
              <p className="text-muted-foreground mb-4">
                Your rights and responsibilities as a client of our facility
              </p>
              <Button variant="outline" className="w-full">
                Download PDF
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
