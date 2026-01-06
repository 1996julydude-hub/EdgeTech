import Link from "next/link"
import { Linkedin, Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="h-8 w-8 bg-white rounded flex items-center justify-center">
                <span className="text-primary font-bold text-sm">E</span>
              </div>
              <span className="text-xl font-bold">Edgetech</span>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Precision automation and industrial solutions for enterprises worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/solutions" className="text-sm text-white/80 hover:text-white transition-colors">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-sm text-white/80 hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-white/80 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="text-sm text-white/80 hover:text-white transition-colors">
                  Sustainability
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/resources" className="text-sm text-white/80 hover:text-white transition-colors">
                  Technical Library
                </Link>
              </li>
              <li>
                <Link
                  href="/resources?type=case-studies"
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/resources?type=white-papers"
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  White Papers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-white/80 hover:text-white transition-colors">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm text-white/80">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>Industrial Park, Bangalore, India</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-white/80">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+91 80 1234 5678</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-white/80">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>info@edgetech.com</span>
              </li>
              <li className="flex items-center space-x-2 mt-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Edgetech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
