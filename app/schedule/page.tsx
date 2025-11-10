import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Calendar, Clock, MapPin, Users, Coffee, UtensilsCrossed, Award, Mic, Gamepad2, Code, Shield, Zap, Palette, Trophy } from 'lucide-react'

export default function SchedulePage() {
  const eventDetails = {
    title: 'UMT-TechVerse',
    date: 'January 9-11, 2026',
    timing: '8:30 AM – 5:30 PM (Each Day)',
    venue: 'University of Management and Technology (UMT), Lahore',
    organizers: 'UMT Inter AI Club, UMT ACM, UMT Gaming Lounge, UMT Cyber Security Club, UMT IEEE Student Branch'
  }

  const eventDays = [
    {
      date: 'January 9, 2026',
      day: 'Day 1',
      theme: 'Opening & Competition Kickoff',
      schedule: [
        {
          time: '08:30 AM – 09:30 AM',
          title: 'Registration & Welcome Briefing',
          type: 'registration',
          description: 'Check-in and welcome session for all participants',
          location: 'Main Gate / Cb1',
          icon: Users
        },
        {
          time: '09:30 AM – 11:00 AM',
          title: 'Opening Ceremony',
          type: 'ceremony',
          description: 'Official opening with speeches and event overview',
          location: 'Hakeem Saeed Hall',
          icon: Award
        },
        {
          time: '11:30 AM – 5:30 PM',
          title: 'AI Hackathon',
          type: 'hackathon',
          description: 'Artificial Intelligence development competition',
          location: 'FYP-2 (611)',
          icon: Code
        },
        {
          time: '12:30 AM – 5:30 PM',
          title: 'UI/UX Design Competition',
          type: 'design',
          description: 'User Interface and User Experience design challenge',
          location: 'TBA',
          icon: Palette
        },
        {
          time: '11:30 AM – 5:30 PM',
          title: 'FIFA Tournament',
          type: 'gaming',
          description: 'FIFA gaming competition',
          location: 'SEN 305',
          icon: Gamepad2
        },
        {
          time: '11:30 AM – 5:30 PM',
          title: 'Tekken Tournament',
          type: 'gaming',
          description: 'Tekken fighting game competition',
          location: 'Sen 307',
          icon: Gamepad2
        },
        {
          time: '11:30 AM – 5:30 PM',
          title: 'Valorant Tournament',
          type: 'gaming',
          description: 'Valorant esports competition',
          location: 'CB1 501',
          icon: Gamepad2
        },
        {
          time: '11:30 AM – 5:30 PM',
          title: 'PUBG Tournament',
          type: 'gaming',
          description: 'PUBG Mobile battle royale competition',
          location: 'FYP 1- STD Building',
          icon: Gamepad2
        },
        {
          time: '1:00 PM – 05:30 PM',
          title: 'Web Development',
          type: 'development',
          description: 'Web development competition and coding challenges',
          location: 'CB2 702,802',
          icon: Code
        },
        {
          time: '1:00 PM – 4:30 PM',
          title: 'Speed Wiring',
          type: 'hardware',
          description: 'Electronics and circuit wiring competition',
          location: 'DLD Lab',
          icon: Zap
        },
        {
          time: '1:00 PM – 5:30 PM',
          title: 'Capture the Flag (CTF)',
          type: 'security',
          description: 'Cybersecurity capture the flag challenges',
          location: 'CB2 602',
          icon: Shield
        },
        {
          time: '02:30 PM – 04:30 PM',
          title: 'Guest Speaker Session/Workshop',
          type: 'workshop',
          description: 'Industry expert talks and technical workshops',
          location: '1C17 (Saleem Asghar Hall)',
          icon: Users
        },
        {
          time: '05:30 PM onwards',
          title: 'Drama / Jamming Session',
          type: 'entertainment',
          description: 'Cultural performances and music jamming',
          location: 'Hakeem Saeed Hall',
          icon: Mic
        }
      ]
    },
    {
      date: 'January 10, 2026',
      day: 'Day 2',
      theme: 'Intensive Competition & Workshops',
      schedule: [
        {
          time: '09:00 AM – 10:00 AM',
          title: 'Registration & Welcome Briefing',
          type: 'registration',
          description: 'Day 2 registration and briefing session',
          location: 'Main Gate / Cb1',
          icon: Users
        },
        {
          time: '11:00 AM – 4:00 PM',
          title: 'Speed Programming',
          type: 'development',
          description: 'Rapid programming and algorithm challenges',
          location: 'CB2 702,802',
          icon: Code
        },
        {
          time: '10:00 AM – 05:30 PM',
          title: 'AI Hackathon',
          type: 'hackathon',
          description: 'Continued AI development competition',
          location: 'FYP-2 (611)',
          icon: Code
        },
        {
          time: '11:00 AM – 5:30 PM',
          title: 'FIFA Tournament',
          type: 'gaming',
          description: 'FIFA gaming competition continued',
          location: 'CB2 203',
          icon: Gamepad2
        },
        {
          time: '11:00 AM – 5:30 PM',
          title: 'Tekken Tournament',
          type: 'gaming',
          description: 'Tekken fighting game competition continued',
          location: 'CB2 305',
          icon: Gamepad2
        },
        {
          time: '11:00 AM – 5:30 PM',
          title: 'Valorant Tournament',
          type: 'gaming',
          description: 'Valorant esports competition continued',
          location: 'CB1 501',
          icon: Gamepad2
        },
        {
          time: '10:00 AM – 5:30 PM',
          title: 'PUBG Tournament',
          type: 'gaming',
          description: 'PUBG Mobile battle royale competition continued',
          location: 'FYP-1 STD',
          icon: Gamepad2
        },
        {
          time: '10:00 AM – 1:30 PM',
          title: 'LFR & Obstacle Course',
          type: 'robotics',
          description: 'Line Following Robot and obstacle navigation challenges',
          location: 'STD 314',
          icon: Zap
        },
        {
          time: '12:30 AM – 5:30 PM',
          title: 'UI/UX Design Competition',
          type: 'design',
          description: 'Continued UI/UX design challenge',
          location: 'TBA',
          icon: Palette
        },
        {
          time: '2:00 PM – 5:30 PM',
          title: 'Sumo War',
          type: 'robotics',
          description: 'Robot sumo wrestling competition',
          location: 'STD 319',
          icon: Zap
        },
        {
          time: '11:00 AM – 5:30 PM',
          title: 'Web Development',
          type: 'development',
          description: 'Continued web development competition',
          location: 'CB2 702,802',
          icon: Code
        },
        {
          time: '10:30 AM – 12:30 PM',
          title: 'Hack the Box Meetup',
          type: 'security',
          description: 'Cybersecurity platform meetup and challenges',
          location: '1C17 (Saleem Asghar)',
          icon: Shield
        },
        {
          time: '12:30 PM – 4:30 PM',
          title: 'Project Showcase',
          type: 'presentation',
          description: 'Mid-event project presentations and demos',
          location: 'CB2 602',
          icon: Award
        },
        {
          time: '05:30 PM onwards',
          title: 'Qawali Night',
          type: 'entertainment',
          description: 'Traditional Qawali music performance',
          location: 'Hakeem Saeed Hall',
          icon: Mic
        }
      ]
    },
    {
      date: 'January 11, 2026',
      day: 'Day 3',
      theme: 'Finals & Closing Ceremony',
      schedule: [
        {
          time: '9:30 AM – 01:00 PM',
          title: 'Time Reserved for Contingencies or Overflow Finals',
          type: 'contingency',
          description: 'Reserved time for any overflow finals or unexpected delays',
          location: 'Venues TBD',
          icon: Clock
        },
        {
          time: '9:30 AM – 11:00 AM',
          title: 'AI Hackathon Final Submission',
          type: 'hackathon',
          description: 'Final submissions and project completion for AI Hackathon',
          location: 'FYP-2 (611 STD)',
          icon: Code
        },
        {
          time: '9:30 AM – 1:00 PM',
          title: 'Scavenger Hunt',
          type: 'activity',
          description: 'Campus-wide scavenger hunt activity',
          location: 'Campus-Wide',
          icon: Users
        },
        {
          time: '10:00 AM – 1:00 PM',
          title: 'Judging Session',
          type: 'judging',
          description: 'Final judging and evaluation of all competition entries',
          location: 'CB1 304-B, CB1 306 B',
          icon: Award
        },
        {
          time: '01:30 PM – 04:30 PM',
          title: 'Awards & Certificates Distribution',
          type: 'ceremony',
          description: 'Award ceremony and certificate distribution for all participants',
          location: 'Hakeem Saeed Hall',
          icon: Trophy
        },
        {
          time: '04:30 PM onwards',
          title: 'Formal Dinner & Closing Ceremony',
          type: 'ceremony',
          description: 'Formal dinner and official closing ceremony',
          location: 'TBA',
          icon: Award
        }
      ]
    }
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'registration':
        return 'bg-blue-500/20 text-blue-300 border border-blue-400/30'
      case 'ceremony':
        return 'bg-purple-500/20 text-purple-300 border border-purple-400/30'
      case 'hackathon':
        return 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30'
      case 'gaming':
        return 'bg-green-500/20 text-green-300 border border-green-400/30'
      case 'development':
        return 'bg-indigo-500/20 text-indigo-300 border border-indigo-400/30'
      case 'security':
        return 'bg-red-500/20 text-red-300 border border-red-400/30'
      case 'design':
        return 'bg-pink-500/20 text-pink-300 border border-pink-400/30'
      case 'hardware':
        return 'bg-yellow-500/20 text-yellow-300 border border-yellow-400/30'
      case 'robotics':
        return 'bg-orange-500/20 text-orange-300 border border-orange-400/30'
      case 'workshop':
        return 'bg-teal-500/20 text-teal-300 border border-teal-400/30'
      case 'entertainment':
        return 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
      case 'presentation':
        return 'bg-violet-500/20 text-violet-300 border border-violet-400/30'
      case 'judging':
        return 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
      case 'activity':
        return 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
      case 'contingency':
        return 'bg-slate-500/20 text-slate-300 border border-slate-400/30'
      default:
        return 'bg-gray-500/20 text-gray-300 border border-gray-400/30'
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
                {eventDetails.title}
              </Badge>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-500">
              Event Schedule
            </h1>

            <p className="text-xl text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Three days of intensive competition, innovation, and networking at the University of Management and Technology, Lahore
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <Calendar className="h-5 w-5 text-cyan-400" />
                <span>{eventDetails.date}</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <Clock className="h-5 w-5 text-purple-400" />
                <span>{eventDetails.timing}</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span className="text-center">{eventDetails.venue}</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-slate-400 mb-4">Organized by:</p>
              <p className="text-slate-300 text-sm max-w-2xl mx-auto leading-relaxed">
                {eventDetails.organizers}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <Tabs defaultValue="day1" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 bg-slate-800/60 backdrop-blur-lg border border-slate-700">
              {eventDays.map((day, index) => (
                <TabsTrigger
                  key={index}
                  value={`day${index + 1}`}
                  className="text-slate-300 data-[state=active]:text-cyan-300 data-[state=active]:bg-slate-700/50 transition-all duration-300"
                >
                  {day.day}
                  <br />
                  <span className="text-xs opacity-75">{day.date}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {eventDays.map((day, dayIndex) => (
              <TabsContent key={dayIndex} value={`day${dayIndex + 1}`}>
                <div className="space-y-6">
                  <div className="text-center mb-8">
                    <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                      {day.day}: {day.theme}
                    </h2>
                    <p className="text-slate-300">{day.date}</p>
                  </div>

                  <div className="space-y-4">
                    {day.schedule.map((item, itemIndex) => {
                      const IconComponent = item.icon || Clock
                      return (
                        <div key={itemIndex} className="group relative">
                          <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                          <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-cyan-400/60 rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 group overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                            <CardContent className="p-0 relative z-10">
                              <div className="flex items-start gap-4">
                                <div className="shrink-0">
                                  <div className="w-12 h-12 bg-slate-700/50 rounded-lg flex items-center justify-center group-hover:bg-slate-600/50 transition-colors duration-300">
                                    <IconComponent className="h-6 w-6 text-cyan-400" />
                                  </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-3 mb-3">
                                    <Badge className={getTypeColor(item.type)}>
                                      {item.type.charAt(0).toUpperCase() + item.type.slice(1).replace('_', ' ')}
                                    </Badge>
                                    <h3 className="font-semibold text-lg text-white group-hover:text-cyan-300 transition-colors duration-300">
                                      {item.title}
                                    </h3>
                                  </div>
                                  <div className="flex items-center gap-6 text-sm text-slate-400 mb-3">
                                    <div className="flex items-center gap-2">
                                      <Clock className="h-4 w-4 text-purple-400" />
                                      <span>{item.time}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <MapPin className="h-4 w-4 text-blue-400" />
                                      <span>{item.location}</span>
                                    </div>
                                  </div>
                                  <p className="text-slate-300 leading-relaxed">{item.description}</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>

          {/* Important Notes */}
          <div className="mt-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                Important Notes
              </h2>
              <p className="text-slate-300">Please read carefully for a smooth event experience</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="group relative">
                <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-cyan-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 group overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                  <CardHeader className="relative z-10">
                    <CardTitle className="text-xl text-white group-hover:text-cyan-300 transition-colors duration-300">Timing & Attendance</CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <ul className="space-y-3 text-slate-300">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 shrink-0"></div>
                        <span>All sessions start promptly at the scheduled time</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 shrink-0"></div>
                        <span>Late arrivals may miss important instructions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 shrink-0"></div>
                        <span>Full attendance is required for certificate eligibility</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 shrink-0"></div>
                        <span>Breaks are scheduled for networking and rest</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-purple-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 group overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all duration-300"></div>
                  <CardHeader className="relative z-10">
                    <CardTitle className="text-xl text-white group-hover:text-purple-300 transition-colors duration-300">Preparation Guidelines</CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <ul className="space-y-3 text-slate-300">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 shrink-0"></div>
                        <span>Bring your laptop with required software installed</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 shrink-0"></div>
                        <span>Review prerequisites before each session</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 shrink-0"></div>
                        <span>Test your development environment in advance</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 shrink-0"></div>
                        <span>Bring business cards for networking</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row gap-6 p-8 bg-slate-800/40 backdrop-blur-lg rounded-3xl border border-slate-700/50">
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4 text-white">Schedule Questions?</h2>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  Contact us for any schedule-related inquiries or special accommodations
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>24/7 Support Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <span>On-site Help Desk</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                    <span>Live Updates</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="mailto:schedule@techverse2026.pk"
                className="inline-flex items-center gap-3 bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70 rounded-lg"
              >
                <span>Contact Schedule Team</span>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}