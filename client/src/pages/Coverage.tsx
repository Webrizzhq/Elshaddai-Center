import { DollarSign, FileText, CheckCircle } from "lucide-react";

export default function Coverage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-full gradient-animated text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Coverage & Billing
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Information about insurance coverage, billing rates, and payment
            options for recuperative care services.
          </p>
        </div>
      </section>

      {/* Accepted Insurance */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Accepted Insurance
          </h2>

          <div className="max-w-4xl">
            <div className="bg-white rounded-xl p-8 border border-border mb-8">
              <div className="flex gap-4 mb-6">
                <CheckCircle className="w-8 h-8 text-primary flex-shrink-0" />
                <h3 className="text-2xl font-bold text-foreground">
                  MHCP (Minnesota Health Care Programs)
                </h3>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                El Shaddai Recuperative Center is enrolled as a provider with
                MHCP. We accept both fee-for-service (FFS) and managed care
                organization (MCO) coverage through MHCP.
              </p>
            </div>

            <div className="bg-accent/10 border border-accent/20 rounded-lg p-8">
              <p className="text-foreground leading-relaxed">
                <strong>Important:</strong> Clients must be MHCP-eligible members
                and have a valid referral from a hospital or clinic to receive
                recuperative care services. We verify eligibility at admission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Rates */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Service Rates
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            <div className="bg-white rounded-xl p-8 border border-border">
              <div className="flex gap-4 mb-6">
                <DollarSign className="w-8 h-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    Health Services Rate
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Bundled daily rate
                  </p>
                </div>
              </div>
              <p className="text-5xl font-bold text-primary mb-4">$300</p>
              <p className="text-lg text-muted-foreground mb-6">per day</p>
              <ul className="space-y-2">
                <li className="flex gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-foreground">Nursing care</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-foreground">Medication management</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-foreground">Medical oversight</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-foreground">Care coordination</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <div className="flex gap-4 mb-6">
                <DollarSign className="w-8 h-8 text-secondary flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    Facility Rate
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Room & board daily rate
                  </p>
                </div>
              </div>
              <p className="text-5xl font-bold text-secondary mb-4">$34</p>
              <p className="text-lg text-muted-foreground mb-6">per day</p>
              <ul className="space-y-2">
                <li className="flex gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-foreground">Safe accommodation</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-foreground">Meals & hygiene</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-foreground">Daily wellness checks</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-foreground">Facility support</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 max-w-4xl">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Total Daily Cost
              </h3>
              <p className="text-4xl font-bold text-primary mb-4">$334</p>
              <p className="text-lg text-muted-foreground">
                Combined health services and facility rate per day
              </p>
              <p className="text-muted-foreground mt-4">
                <strong>Example:</strong> A 7-day stay would total $2,338 in
                services, all covered by MHCP for eligible members.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Billing Details */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Billing & Payment
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-primary mb-6">
                How Billing Works
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="font-bold text-accent flex-shrink-0">1.</span>
                  <div>
                    <p className="font-semibold text-foreground">
                      MHCP Verification
                    </p>
                    <p className="text-sm text-muted-foreground">
                      We verify your MHCP eligibility at admission
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-accent flex-shrink-0">2.</span>
                  <div>
                    <p className="font-semibold text-foreground">
                      Daily Billing
                    </p>
                    <p className="text-sm text-muted-foreground">
                      We bill MHCP daily for services provided
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-accent flex-shrink-0">3.</span>
                  <div>
                    <p className="font-semibold text-foreground">
                      No Out-of-Pocket Cost
                    </p>
                    <p className="text-sm text-muted-foreground">
                      MHCP covers all eligible services - no cost to you
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-secondary mb-6">
                What We Bill For
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Health services (nursing, medications, care)
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Facility services (room, board, meals)
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Care coordination and case management
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span className="text-foreground">
                    Daily wellness checks and monitoring
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility & Requirements */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Billing Eligibility Requirements
          </h2>

          <div className="max-w-4xl">
            <div className="space-y-4">
              <div className="flex gap-4 p-6 bg-white rounded-lg border border-border">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    MHCP Membership
                  </h3>
                  <p className="text-muted-foreground">
                    Must be an active MHCP member at time of admission
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-white rounded-lg border border-border">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Valid Referral
                  </h3>
                  <p className="text-muted-foreground">
                    Referral must be from a hospital or clinic provider
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-white rounded-lg border border-border">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Unhoused Status
                  </h3>
                  <p className="text-muted-foreground">
                    Must be experiencing homelessness or be unhoused
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-white rounded-lg border border-border">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Medical Condition
                  </h3>
                  <p className="text-muted-foreground">
                    Have a physical medical condition requiring care
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-white rounded-lg border border-border">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Daily Wellness Check
                  </h3>
                  <p className="text-muted-foreground">
                    Must participate in daily in-person wellness checks to bill
                    for room and board
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12">
            Questions About Billing?
          </h2>

          <div className="max-w-4xl bg-white rounded-xl p-8 border border-border">
            <p className="text-lg text-muted-foreground mb-6">
              If you have questions about coverage, billing, or insurance, please
              contact us directly. Our staff can help explain costs and verify
              your coverage.
            </p>

            <div className="space-y-4">
              <div>
                <p className="font-semibold text-foreground mb-1">Phone</p>
                <a
                  href="tel:651-621-9300"
                  className="text-primary hover:underline text-lg"
                >
                  651-621-9300
                </a>
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">Email</p>
                <a
                  href="mailto:billing@elshaddaicenter.org"
                  className="text-primary hover:underline text-lg"
                >
                  billing@elshaddaicenter.org
                </a>
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">Hours</p>
                <p className="text-muted-foreground">24/7 availability</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
