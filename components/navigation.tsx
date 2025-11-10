'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Menu, X } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Modules', href: '/modules' },
  { name: 'Schedule', href: '/schedule' },
  { name: 'Sponsors', href: '/sponsors' },
  { name: 'About', href: '/about' },
  { name: 'Team', href: '/team' },
  { name: 'Rules', href: '/rules' },
  { name: 'Register', href: '/register' },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { user, profile } = useAuth()

  const isAdmin = profile?.role === 'admin' || user?.user_metadata?.role === 'admin' || user?.app_metadata?.role === 'admin'

  return (
    <header className="bg-slate-900/95 backdrop-blur-lg border-b border-slate-800/50 shadow-xl relative z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300">
            TECHVERSE CH 02
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-all duration-300 hover:text-cyan-300 hover:scale-105 ${
                  pathname === item.href
                    ? 'text-cyan-300'
                    : 'text-slate-300'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <Button asChild variant="outline" className="border-2 border-purple-400/50 text-purple-300 hover:bg-purple-500/20 hover:text-purple-200 backdrop-blur-sm shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                <Link href={isAdmin ? "/admin" : "/dashboard"}>
                  {isAdmin ? "Admin Panel" : "Dashboard"}
                </Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="outline" className="border-2 border-purple-400/50 text-purple-300 hover:bg-purple-500/20 hover:text-purple-200 backdrop-blur-sm shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                  <Link href="/auth/signin">Sign In</Link>
                </Button>
                <Button asChild className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-6 py-2 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70">
                  <Link href="/register">Register</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="hover:bg-purple-500/20 hover:text-purple-300 transition-all duration-300">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-4 mt-8">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`text-lg font-medium transition-all duration-300 hover:text-cyan-300 hover:scale-105 ${
                      pathname === item.href
                        ? 'text-cyan-300'
                        : 'text-slate-300'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 border-t">
                  {user ? (
                    <Button asChild className="w-full bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-6 py-2 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70">
                      <Link href={isAdmin ? "/admin" : "/dashboard"} onClick={() => setMobileMenuOpen(false)}>
                        {isAdmin ? "Admin Panel" : "Dashboard"}
                      </Link>
                    </Button>
                  ) : (
                    <div className="space-y-2">
                      <Button asChild variant="outline" className="w-full border-2 border-purple-400/50 text-purple-300 hover:bg-purple-500/20 hover:text-purple-200 backdrop-blur-sm shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                        <Link href="/auth/signin" onClick={() => setMobileMenuOpen(false)}>
                          Sign In
                        </Link>
                      </Button>
                      <Button asChild className="w-full bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-6 py-2 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70">
                        <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                          Register
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}