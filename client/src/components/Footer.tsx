import { Link } from "wouter";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background mt-16">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-accent">
              El Shaddai Center
            </h3>
            <p className="text-sm text-background/80 leading-relaxed">
              Short-term 24/7 recuperative care for adults recovering from
              illness while unhoused.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-accent">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/who-we-serve"
                  className="text-sm text-background/80 hover:text-accent transition-colors"
                >
                  Who We Serve
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-background/80 hover:text-accent transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/referrals"
                  className="text-sm text-background/80 hover:text-accent transition-colors"
                >
                  Referrals
                </Link>
              </li>
              <li>
                <Link
                  href="/admissions"
                  className="text-sm text-background/80 hover:text-accent transition-colors"
                >
                  Admissions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-accent">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-accent" />
                <span className="text-sm text-background/80">
                  152 Page St W<br />
                  St Paul, MN 55107
                </span>
              </li>
              <li className="flex gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 mt-0.5 text-accent" />
                <a
                  href="tel:651-621-9300"
                  className="text-sm text-background/80 hover:text-accent transition-colors"
                >
                  651-621-9300
                </a>
              </li>
              <li className="flex gap-2">
                <Clock className="w-4 h-4 flex-shrink-0 mt-0.5 text-accent" />
                <span className="text-sm text-background/80">
                  24/7 Care Available
                </span>
              </li>
            </ul>
          </div>

             {/* Compliance */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-accent">
              Compliance
            </h4>
            <ul className="space-y-2 text-xs text-background/70">
              <li className="flex gap-2"><span>✓</span> HIPAA Compliant</li>
              <li className="flex gap-2"><span>✓</span> MHCP Enrolled</li>
              <li className="flex gap-2"><span>✓</span> Licensed Providers</li>
              <li className="flex gap-2"><span>✓</span> 24/7 Supervision</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8">
          {/* Privacy & Legal */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            <p className="text-xs text-background/60">
              © 2025 El Shaddai Recuperative Center. All rights reserved.
            </p>
            <div className="flex gap-6">
            <Link
              href="/compliance"
              className="text-xs text-background/60 hover:text-accent transition-colors duration-200"
            >
              Privacy & Compliance
            </Link>
            <a
              href="mailto:info@elshaddaicenter.org"
              className="text-xs text-background/60 hover:text-accent transition-colors duration-200"
            >
              Contact Us
            </a>
            </div>
          </div>

          {/* Non-Discrimination Statement */}
          <div className="bg-background/10 rounded-lg p-4 border border-background/20">
            <p className="text-xs text-background/70 leading-relaxed">
              <strong>Non-Discrimination Notice:</strong> El Shaddai Recuperative
              Center does not discriminate based on race, color, national origin,
              sex, age, disability, or any other protected characteristic. We are
              committed to providing equitable, dignified care to all individuals
              we serve.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
