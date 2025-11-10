import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-blue-400">TECHVERSE 2026</h3>
            <p className="text-gray-400">
              Pakistan's premier technology event bringing together innovators and tech enthusiasts.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/modules" className="text-gray-400 hover:text-white transition-colors">
                  Modules
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-gray-400 hover:text-white transition-colors">
                  Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Event Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Event Info</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📅 January 9-11, 2026</li>
              <li>📍 Pakistan</li>
              <li>👥 2000+ Participants</li>
              <li>🏆 16 Competition Modules</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="mailto:info@techverse2026.pk" className="hover:text-white transition-colors">
                  info@techverse2026.pk
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/company/techverse2026" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://twitter.com/techverse2026" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Techverse 2026. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}