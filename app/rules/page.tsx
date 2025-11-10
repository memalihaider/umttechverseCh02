import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Shield, FileText, Lock, AlertTriangle, CheckCircle, XCircle, Mail, Phone, ExternalLink } from 'lucide-react'

export default function RulesPage() {
  const generalRules = [
    {
      title: 'No use of prohibited items',
      description: 'Use of drugs, vapes, cigarettes or any form of intoxicants is strictly prohibited within the University of Management and Technology (UMT) premises and during all event activities.',
      consequence: 'Violation will result in immediate disqualification and referral to the UMT Disciplinary Committee.',
      icon: XCircle,
      severity: 'Critical'
    },
    {
      title: 'Respect event staff and volunteers',
      description: 'All participants are expected to behave respectfully with organizing team members, volunteers, faculty and fellow participants.',
      consequence: '',
      icon: CheckCircle,
      severity: 'High'
    },
    {
      title: 'Judges\' decision is final',
      description: 'For all competitions, the decision made by the panel of judges will be considered final and binding. No objections or challenges will be entertained.',
      consequence: '',
      icon: Shield,
      severity: 'High'
    },
    {
      title: 'Event property and materials',
      description: 'Any damage to university property, event equipment or competition materials will result in penalties and will be the participant\'s sole responsibility, including liability for cost.',
      consequence: 'This may also result in removal from the event.',
      icon: AlertTriangle,
      severity: 'High'
    },
    {
      title: 'Identification and verification',
      description: 'Participants must carry their university ID or CNIC and Techverse Registration Card at all times for entry and verification.',
      consequence: '',
      icon: CheckCircle,
      severity: 'Medium'
    },
    {
      title: 'Maintain decorum',
      description: 'Participants are expected to maintain proper attire and behavior during formal and informal segments like workshops, competitions, and social events.',
      consequence: '',
      icon: CheckCircle,
      severity: 'Medium'
    },
    {
      title: 'Punctuality is required',
      description: 'Be on time for all events. Late arrivals may lead to disqualification or denied entry for specific activities.',
      consequence: '',
      icon: CheckCircle,
      severity: 'Medium'
    },
    {
      title: 'Respect performance boundaries',
      description: 'During social events, any unruly or offensive behavior will result in immediate action.',
      consequence: '',
      icon: AlertTriangle,
      severity: 'High'
    }
  ]

  const termsConditions = [
    {
      title: 'Eligibility',
      content: 'All university students with valid institutional identification are eligible to participate.',
      icon: CheckCircle
    },
    {
      title: 'Registration confirmation',
      content: 'Only those who have successfully completed the online registration and received confirmation will be eligible for participation.',
      icon: CheckCircle
    },
    {
      title: 'Changes to event schedule',
      content: 'The organizing team reserves the right to alter the schedule, timing or lineup of competitions, workshops or social events without prior notice.',
      icon: AlertTriangle
    },
    {
      title: 'Formal dinner and competition kits',
      content: 'Participants who register will be eligible for: • Formal Dinner (for winners and top achievers) • Competition materials (based on their selected categories)',
      icon: CheckCircle
    },
    {
      title: 'Disqualification clause',
      content: 'Any participant found violating rules, disturbing other attendees or disrespecting the team will be disqualified without refund or reconsideration.',
      icon: XCircle
    },
    {
      title: 'Code of conduct',
      content: 'Participants are expected to follow all UMT and Techverse policies. The organizing team reserves the right to refuse entry or remove participants who fail to comply.',
      icon: Shield
    },
    {
      title: 'No refund policy',
      content: 'All registration fees are non-refundable under any circumstances, including disqualification, withdrawal, or absence.',
      icon: XCircle
    },
    {
      title: 'No addition/replacement policy',
      content: 'Once registration is confirmed, no addition or replacement of team members will be allowed.',
      icon: AlertTriangle
    }
  ]

  const privacyPolicy = [
    {
      title: 'Data collection',
      content: 'We only collect data necessary for registration, identity verification, and participation tracking (e.g. name, contact info, university name, CNIC or student ID).',
      icon: Lock
    },
    {
      title: 'Data usage',
      content: 'Your data will be used solely for the purpose of: • Verifying event participation • Generating certificates • Providing event updates and schedules',
      icon: FileText
    },
    {
      title: 'Data sharing',
      content: 'Your personal data will not be shared with third parties without your explicit consent, except in case of disciplinary action or law enforcement requests.',
      icon: Shield
    },
    {
      title: 'Data security',
      content: 'All data is stored securely and will be deleted after the event ends unless needed for issuing certificates or follow-up communication (e.g., feedback or future events).',
      icon: Lock
    },
    {
      title: 'Consent',
      content: 'By registering, you give Techverse permission to use your name and photographs captured during the event for promotional or documentation purposes.',
      icon: CheckCircle
    }
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-500/20 text-red-300 border border-red-400/30'
      case 'High':
        return 'bg-orange-500/20 text-orange-300 border border-orange-400/30'
      case 'Medium':
        return 'bg-yellow-500/20 text-yellow-300 border border-yellow-400/30'
      default:
        return 'bg-slate-500/20 text-slate-300 border border-slate-400/30'
    }
  }

  const getSeverityGlow = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'hover:shadow-red-500/30'
      case 'High':
        return 'hover:shadow-orange-500/30'
      case 'Medium':
        return 'hover:shadow-yellow-500/30'
      default:
        return 'hover:shadow-slate-500/30'
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden">
      {/* Continuous Background Layer */}
      <div className="fixed inset-0 bg-linear-to-br from-slate-900 via-purple-900/20 to-slate-900 pointer-events-none"></div>

      {/* Continuous Purple Light Effects */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Top-left purple glow */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        {/* Bottom-right purple glow */}
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        {/* Center purple reflection */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-400/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        {/* Floating purple orbs */}
        <div className="absolute top-20 right-20 w-4 h-4 bg-purple-400 rounded-full blur-sm animate-bounce" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-32 left-16 w-6 h-6 bg-purple-300 rounded-full blur-sm animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-purple-500 rounded-full blur-sm animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}></div>
      </div>

      {/* Continuous Dynamic Light Rays */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-cyan-500/15 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blue-500/10 rounded-full blur-xl animate-bounce" style={{ animationDuration: '4s' }}></div>
        <div className="absolute top-1/3 right-1/3 w-16 h-16 bg-purple-400/15 rounded-full blur-lg animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-2/3 left-1/3 w-20 h-20 bg-cyan-400/12 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '3s' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-28 h-28 bg-purple-500/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Continuous Geometric Shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-10 w-2 h-2 bg-purple-400 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
        <div className="absolute bottom-40 left-20 w-1 h-1 bg-cyan-400 rounded-full animate-ping" style={{ animationDuration: '2s', animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-10 w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-3/4 right-20 w-2 h-2 bg-purple-300 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/4 left-1/4 w-1.5 h-1.5 bg-cyan-300 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>

      {/* Hero Section */}
      <section className="relative py-24 text-white">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 rounded-full px-6 py-3 mb-8 hover:bg-purple-500/30 transition-all duration-300">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              <Badge className="bg-transparent text-purple-300 border-0 text-sm font-medium">
                Official Guidelines
              </Badge>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-500">
              Techverse: Rules, Terms & Conditions
            </h1>

            <p className="text-xl text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              To ensure a safe, respectful, and enjoyable environment for all participants and guests, these comprehensive guidelines will be strictly enforced during the entire Techverse event.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <Shield className="h-5 w-5 text-purple-400" />
                <span>General Rules</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <FileText className="h-5 w-5 text-blue-400" />
                <span>Terms & Conditions</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <Lock className="h-5 w-5 text-cyan-400" />
                <span>Privacy Policy</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-slate-400 mb-4">University of Management and Technology - Lahore</p>
              <p className="text-slate-300 text-sm max-w-2xl mx-auto leading-relaxed">
                Building Pakistan's tech future through innovation, collaboration, and excellence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* General Rules Section */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-2xl px-6 py-4 mb-6">
              <Shield className="h-8 w-8 text-cyan-400" />
              <h2 className="text-4xl font-bold text-white">General Rules and Guidelines</h2>
            </div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              To ensure a safe, respectful, and enjoyable environment for all participants and guests, the following rules will be strictly enforced during the entire Techverse event.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {generalRules.map((rule, index) => {
              const IconComponent = rule.icon
              const glowClass = getSeverityGlow(rule.severity)
              return (
                <div key={index} className="group relative">
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  <Card className={`relative hover:shadow-2xl transition-all duration-500 hover:scale-105 group shadow-lg bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-cyan-400/60 rounded-2xl overflow-hidden min-h-64 flex flex-col ${glowClass}`}>
                    <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                    <CardHeader className="relative z-10 pb-2">
                      <CardTitle className="flex items-center gap-3 group-hover:text-cyan-300 transition-colors duration-300 text-white">
                        <IconComponent className={`h-6 w-6 ${rule.severity === 'Critical' ? 'text-red-400' : rule.severity === 'High' ? 'text-orange-400' : rule.severity === 'Medium' ? 'text-yellow-400' : 'text-cyan-400'}`} />
                        {rule.title}
                      </CardTitle>
                      <Badge className={`${getSeverityColor(rule.severity)} group-hover:scale-110 transition-transform duration-300`}>
                        {rule.severity}
                      </Badge>
                    </CardHeader>
                    <CardContent className="relative z-10 flex-1 flex flex-col justify-between">
                      <p className="text-slate-300 mb-3 leading-relaxed group-hover:text-slate-200 transition-colors duration-300">
                        {rule.description}
                      </p>
                      {rule.consequence && (
                        <p className="text-red-300 text-sm font-medium bg-red-500/10 border border-red-400/20 rounded-lg p-3 group-hover:bg-red-500/20 transition-colors duration-300">
                          ⚠️ {rule.consequence}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Terms and Conditions Section */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-2xl px-6 py-4 mb-6">
              <FileText className="h-8 w-8 text-blue-400" />
              <h2 className="text-4xl font-bold text-white">Terms and Conditions</h2>
            </div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              By registering for Techverse, you agree to the following terms and conditions that govern your participation in the event.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {termsConditions.map((term, index) => {
              const IconComponent = term.icon
              return (
                <div key={index} className="group relative">
                  <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  <Card className="relative hover:shadow-2xl transition-all duration-500 hover:scale-105 group shadow-lg bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-blue-400/60 rounded-2xl overflow-hidden hover:shadow-blue-500/30 min-h-64 flex flex-col">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all duration-300"></div>
                    <CardHeader className="relative z-10 pb-2">
                      <CardTitle className="flex items-center gap-3 group-hover:text-blue-300 transition-colors duration-300 text-white">
                        <IconComponent className="h-6 w-6 text-blue-400" />
                        {term.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="relative z-10 flex-1 flex flex-col justify-center">
                      <p className="text-slate-300 leading-relaxed group-hover:text-slate-200 transition-colors duration-300 whitespace-pre-line">
                        {term.content}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Privacy Policy Section */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-2xl px-6 py-4 mb-6">
              <Lock className="h-8 w-8 text-cyan-400" />
              <h2 className="text-4xl font-bold text-white">Privacy Policy</h2>
            </div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Your privacy and data security are important to us. We commit to the following data protection practices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {privacyPolicy.map((policy, index) => {
              const IconComponent = policy.icon
              return (
                <div key={index} className="group relative">
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  <Card className="relative hover:shadow-2xl transition-all duration-500 hover:scale-105 group shadow-lg bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-cyan-400/60 rounded-2xl overflow-hidden hover:shadow-cyan-500/30 min-h-64 flex flex-col">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                    <CardHeader className="relative z-10 pb-2">
                      <CardTitle className="flex items-center gap-3 group-hover:text-cyan-300 transition-colors duration-300 text-white">
                        <IconComponent className="h-6 w-6 text-cyan-400" />
                        {policy.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="relative z-10 flex-1 flex flex-col justify-center">
                      <p className="text-slate-300 leading-relaxed group-hover:text-slate-200 transition-colors duration-300 whitespace-pre-line">
                        {policy.content}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-2xl px-6 py-4 mb-8">
              <Mail className="h-8 w-8 text-purple-400" />
              <h2 className="text-4xl font-bold text-white">For Queries</h2>
            </div>

            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
              Have questions about our rules, terms, or privacy policy? Our team is here to help.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="group relative">
                <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                <Card className="relative hover:shadow-2xl transition-all duration-500 hover:scale-105 group shadow-lg bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-purple-400/60 rounded-2xl overflow-hidden hover:shadow-purple-500/30 min-h-56 flex flex-col">
                  <CardContent className="p-6 text-center relative z-10 flex-1 flex flex-col justify-center">
                    <Mail className="h-12 w-12 text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-purple-300 transition-colors duration-300">Email</h3>
                    <a
                      href="mailto:info@techverse2026.pk"
                      className="text-purple-300 hover:text-purple-200 transition-colors duration-300 flex items-center justify-center gap-2 group-hover:scale-105 transform"
                    >
                      info@techverse2026.pk
                      <ExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                  </CardContent>
                </Card>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                <Card className="relative hover:shadow-2xl transition-all duration-500 hover:scale-105 group shadow-lg bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-cyan-400/60 rounded-2xl overflow-hidden hover:shadow-cyan-500/30 min-h-56 flex flex-col">
                  <CardContent className="p-6 text-center relative z-10 flex-1 flex flex-col justify-center">
                    <Phone className="h-12 w-12 text-cyan-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-cyan-300 transition-colors duration-300">Phone</h3>
                    <a
                      href="tel:+923000000000"
                      className="text-cyan-300 hover:text-cyan-200 transition-colors duration-300 flex items-center justify-center gap-2 group-hover:scale-105 transform"
                    >
                      +92 300 0000000
                      <ExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-slate-400 text-sm">
                University of Management and Technology (UMT) - Lahore, Pakistan
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}