import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Rocket, Car, Brain, MessageCircle, GraduationCap, Building, Globe, Trophy, Satellite } from "lucide-react"
import { useTranslations } from 'next-intl'

const getTimelineEvents = (t: any) => [
  {
    year: "1971",
    title: t('events.1971.title'),
    description: t('events.1971.description'),
    icon: GraduationCap,
    color: "blue",
  },
  {
    year: "1989",
    title: t('events.1989.title'),
    description: t('events.1989.description'),
    icon: Globe,
    color: "green",
  },
  {
    year: "1990-1992",
    title: t('events.1990-1992.title'),
    description: t('events.1990-1992.description'),
    icon: GraduationCap,
    color: "blue",
  },
  {
    year: "1992-1995",
    title: t('events.1992-1995.title'),
    description: t('events.1992-1995.description'),
    icon: GraduationCap,
    color: "blue",
  },
  {
    year: "1995",
    title: t('events.1995.title'),
    description: t('events.1995.description'),
    icon: Building,
    color: "orange",
  },
  {
    year: "1995-1999",
    title: t('events.1995-1999.title'),
    description: t('events.1995-1999.description'),
    icon: Building,
    color: "blue",
  },
  {
    year: "1999-2002",
    title: t('events.1999-2002.title'),
    description: t('events.1999-2002.description'),
    icon: Building,
    color: "green",
  },
  {
    year: "2002",
    title: t('events.2002.title'),
    description: t('events.2002.description'),
    icon: Rocket,
    color: "purple",
  },
  {
    year: "2004",
    title: t('events.2004.title'),
    description: t('events.2004.description'),
    icon: Car,
    color: "red",
  },
  {
    year: "2008",
    title: t('events.2008-falcon.title'),
    description: t('events.2008-falcon.description'),
    icon: Rocket,
    color: "purple",
  },
  {
    year: "2008",
    title: t('events.2008-roadster.title'),
    description: t('events.2008-roadster.description'),
    icon: Car,
    color: "red",
  },
  {
    year: "2012",
    title: t('events.2012-dragon.title'),
    description: t('events.2012-dragon.description'),
    icon: Rocket,
    color: "purple",
  },
  {
    year: "2012",
    title: t('events.2012-models.title'),
    description: t('events.2012-models.description'),
    icon: Car,
    color: "red",
  },
  {
    year: "2015",
    title: t('events.2015-landing.title'),
    description: t('events.2015-landing.description'),
    icon: Rocket,
    color: "purple",
  },
  {
    year: "2015",
    title: t('events.2015-openai.title'),
    description: t('events.2015-openai.description'),
    icon: Brain,
    color: "orange",
  },
  {
    year: "2016",
    title: t('events.2016-neuralink.title'),
    description: t('events.2016-neuralink.description'),
    icon: Brain,
    color: "cyan",
  },
  {
    year: "2016",
    title: t('events.2016-boring.title'),
    description: t('events.2016-boring.description'),
    icon: Building,
    color: "gray",
  },
  {
    year: "2017",
    title: t('events.2017.title'),
    description: t('events.2017.description'),
    icon: Car,
    color: "red",
  },
  {
    year: "2018",
    title: t('events.2018.title'),
    description: t('events.2018.description'),
    icon: Rocket,
    color: "purple",
  },
  {
    year: "2019",
    title: t('events.2019.title'),
    description: t('events.2019.description'),
    icon: Satellite,
    color: "blue",
  },
  {
    year: "2020",
    title: t('events.2020.title'),
    description: t('events.2020.description'),
    icon: Rocket,
    color: "purple",
  },
  {
    year: "2021",
    title: t('events.2021.title'),
    description: t('events.2021.description'),
    icon: Trophy,
    color: "yellow",
  },
  {
    year: "2022",
    title: t('events.2022.title'),
    description: t('events.2022.description'),
    icon: MessageCircle,
    color: "blue",
  },
  {
    year: "2023",
    title: t('events.2023.title'),
    description: t('events.2023.description'),
    icon: Brain,
    color: "green",
  },
  {
    year: "2024",
    title: t('events.2024.title'),
    description: t('events.2024.description'),
    icon: Brain,
    color: "green",
  },
  {
    year: "2025",
    title: t('events.2025.title'),
    description: t('events.2025.description'),
    icon: Car,
    color: "red",
  },
]

const colorClasses = {
  blue: "border-blue-500 bg-blue-500",
  green: "border-green-500 bg-green-500",
  red: "border-red-500 bg-red-500",
  purple: "border-purple-500 bg-purple-500",
  orange: "border-orange-500 bg-orange-500",
  cyan: "border-cyan-500 bg-cyan-500",
  yellow: "border-yellow-500 bg-yellow-500",
  gray: "border-gray-500 bg-gray-500",
}

export default function TimelinePage() {
  const t = useTranslations('TimelinePage')
  const timelineEvents = getTimelineEvents(t)

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black">
        <div className="absolute inset-0 bg-[url('/space-bg.jpg')] opacity-10"></div>
        <div className="relative container mx-auto px-6 py-20">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {t('title')}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
              {t('subtitle')}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('description')}
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500"></div>

          <div className="space-y-12">
            {timelineEvents.map((event, index) => {
              const Icon = event.icon
              const colorClass = colorClasses[event.color as keyof typeof colorClasses]

              return (
                <div key={index} className="relative flex items-start gap-8">
                  {/* Timeline Dot */}
                  <div
                    className={`relative z-10 w-16 h-16 rounded-full ${colorClass} flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-8">
                    <Card className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-colors">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-xl text-white">{event.title}</CardTitle>
                          <Badge
                            variant="outline"
                            className={`bg-${event.color}-900 text-${event.color}-300 border-${event.color}-700`}
                          >
                            {event.year}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-300">{event.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid md:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-purple-900 to-purple-800 border-purple-700 text-center">
            <CardContent className="pt-6">
              <Rocket className="w-12 h-12 text-white mx-auto mb-4" />
              <div className="text-3xl font-bold text-white">6</div>
              <p className="text-purple-200">{t('stats.companiesFounded')}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-900 to-blue-800 border-blue-700 text-center">
            <CardContent className="pt-6">
              <Satellite className="w-12 h-12 text-white mx-auto mb-4" />
              <div className="text-3xl font-bold text-white">6000+</div>
              <p className="text-blue-200">{t('stats.starlinkSatellites')}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-900 to-red-800 border-red-700 text-center">
            <CardContent className="pt-6">
              <Car className="w-12 h-12 text-white mx-auto mb-4" />
              <div className="text-3xl font-bold text-white">1.8M+</div>
              <p className="text-red-200">{t('stats.teslaCarsSold')}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-900 to-green-800 border-green-700 text-center">
            <CardContent className="pt-6">
              <Trophy className="w-12 h-12 text-white mx-auto mb-4" />
              <div className="text-3xl font-bold text-white">54</div>
              <p className="text-green-200">{t('stats.yearsOfInnovation')}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
