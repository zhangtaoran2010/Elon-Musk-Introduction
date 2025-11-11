import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTranslations } from 'next-intl'
import {
  Calendar,
  MapPin,
  GraduationCap,
  Briefcase,
  Trophy,
  Zap,
  TrendingUp,
  Rocket,
  Car,
  Brain,
  Satellite,
} from "lucide-react"

export default function HomePage() {
  const t = useTranslations('HomePage')

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black">
        <div className="absolute inset-0 bg-[url('/cosmic-vista.png')] opacity-10"></div>
        <div className="relative container mx-auto px-6 py-20">
          <div className="text-center space-y-6">
            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-blue-500">
              <img src="/elon-musk-portrait.png" alt="Elon Musk Portrait" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {t('title')}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              {t('subtitle')}
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{t('bornDate')}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{t('birthPlace')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16 space-y-16">
        {/* About Section */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-8 h-8 text-blue-400" />
            <h2 className="text-3xl font-bold">{t('about')}</h2>
          </div>
          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                {t('aboutText')}
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Current Roles */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="w-8 h-8 text-green-400" />
            <h2 className="text-3xl font-bold">{t('currentRoles')}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-red-900 to-red-800 border-red-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Car className="w-6 h-6" />
                  Tesla
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-red-100">{t('ceoTesla')}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-900 to-purple-800 border-purple-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Rocket className="w-6 h-6" />
                  SpaceX
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-100">{t('founderSpaceX')}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-900 to-blue-800 border-blue-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Satellite className="w-6 h-6" />
                  X
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-blue-100">{t('ownerX')}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-900 to-green-800 border-green-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Brain className="w-6 h-6" />
                  Neuralink
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-green-100">{t('founderNeuralink')}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Education Section */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-8 h-8 text-blue-400" />
            <h2 className="text-3xl font-bold">{t('educationTitle')}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-blue-400">{t('education.queensUniversity.title')}</CardTitle>
                <p className="text-gray-400">{t('education.queensUniversity.period')}</p>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">{t('education.queensUniversity.degree')}</p>
                <p className="text-sm text-gray-400">{t('education.queensUniversity.location')}</p>
              </CardContent>
            </Card>
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-blue-400">{t('education.upenn.title')}</CardTitle>
                <p className="text-gray-400">{t('education.upenn.period')}</p>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">{t('education.upenn.degree1')}</p>
                <p className="text-gray-300">{t('education.upenn.degree2')}</p>
              </CardContent>
            </Card>
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-blue-400">{t('education.stanford.title')}</CardTitle>
                <p className="text-gray-400">{t('education.stanford.period')}</p>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">{t('education.stanford.degree')}</p>
                <p className="text-red-400 text-sm">{t('education.stanford.note')}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Career Highlights */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="w-8 h-8 text-green-400" />
            <h2 className="text-3xl font-bold">{t('careerHighlights')}</h2>
          </div>
          <div className="space-y-8">
            {/* Zip2 */}
            <div className="relative pl-8 border-l-2 border-blue-500">
              <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full"></div>
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-blue-400">{t('career.zip2.title')}</CardTitle>
                      <p className="text-gray-400">{t('career.zip2.role')}</p>
                    </div>
                    <Badge variant="outline" className="bg-blue-900 text-blue-300">
                      {t('career.zip2.period')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">{t('career.zip2.description')}</p>
                </CardContent>
              </Card>
            </div>

            {/* PayPal */}
            <div className="relative pl-8 border-l-2 border-green-500">
              <div className="absolute -left-2 top-0 w-4 h-4 bg-green-500 rounded-full"></div>
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-green-400">{t('career.paypal.title')}</CardTitle>
                      <p className="text-gray-400">{t('career.paypal.role')}</p>
                    </div>
                    <Badge variant="outline" className="bg-green-900 text-green-300">
                      {t('career.paypal.period')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">{t('career.paypal.description')}</p>
                </CardContent>
              </Card>
            </div>

            {/* SpaceX */}
            <div className="relative pl-8 border-l-2 border-purple-500">
              <div className="absolute -left-2 top-0 w-4 h-4 bg-purple-500 rounded-full"></div>
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-purple-400 flex items-center gap-2">
                        <Rocket className="w-5 h-5" />
                        {t('career.spacex.title')}
                      </CardTitle>
                      <p className="text-gray-400">{t('career.spacex.role')}</p>
                    </div>
                    <Badge variant="outline" className="bg-purple-900 text-purple-300">
                      {t('career.spacex.period')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-gray-300">{t('career.spacex.achievement1')}</p>
                  <p className="text-gray-300">{t('career.spacex.achievement2')}</p>
                  <p className="text-gray-300">{t('career.spacex.achievement3')}</p>
                </CardContent>
              </Card>
            </div>

            {/* Tesla */}
            <div className="relative pl-8 border-l-2 border-red-500">
              <div className="absolute -left-2 top-0 w-4 h-4 bg-red-500 rounded-full"></div>
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-red-400 flex items-center gap-2">
                        <Car className="w-5 h-5" />
                        {t('career.tesla.title')}
                      </CardTitle>
                      <p className="text-gray-400">{t('career.tesla.role')}</p>
                    </div>
                    <Badge variant="outline" className="bg-red-900 text-red-300">
                      {t('career.tesla.period')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-gray-300">{t('career.tesla.achievement1')}</p>
                  <p className="text-gray-300">{t('career.tesla.achievement2')}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Major Achievements */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Trophy className="w-8 h-8 text-yellow-400" />
            <h2 className="text-3xl font-bold">{t('majorAchievements')}</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-purple-900 to-purple-800 border-purple-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Rocket className="w-6 h-6" />
                  {t('achievements.reusableRockets.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-100">{t('achievements.reusableRockets.description')}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-900 to-blue-800 border-blue-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Satellite className="w-6 h-6" />
                  {t('achievements.starlink.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-blue-100">{t('achievements.starlink.description')}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-red-900 to-red-800 border-red-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Car className="w-6 h-6" />
                  {t('achievements.evRevolution.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-red-100">{t('achievements.evRevolution.description')}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-900 to-green-800 border-green-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Zap className="w-6 h-6" />
                  {t('achievements.fullSelfDriving.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-green-100">{t('achievements.fullSelfDriving.description')}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-900 to-orange-800 border-orange-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Brain className="w-6 h-6" />
                  {t('achievements.aiEcosystem.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-orange-100">{t('achievements.aiEcosystem.description')}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-900 to-yellow-800 border-yellow-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Trophy className="w-6 h-6" />
                  {t('achievements.publicRecognition.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-yellow-100">{t('achievements.publicRecognition.description')}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Core Competencies */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Zap className="w-8 h-8 text-orange-400" />
            <h2 className="text-3xl font-bold">{t('coreCompetencies')}</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {t.raw('skills').map((skill: string, index: number) => (
              <Badge key={index} variant="secondary" className="bg-gray-800 text-gray-200 px-4 py-2 text-sm">
                {skill}
              </Badge>
            ))}
          </div>
        </section>

        {/* Recent Updates */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="w-8 h-8 text-emerald-400" />
            <h2 className="text-3xl font-bold">{t('recentUpdates')}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-purple-400">{t('updates.starshipMars.title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">{t('updates.starshipMars.description')}</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-blue-400">{t('updates.xPlatform.title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">{t('updates.xPlatform.description')}</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-red-400">{t('updates.teslaRobotaxi.title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">{t('updates.teslaRobotaxi.description')}</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-green-400">{t('updates.xaiEnterprise.title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">{t('updates.xaiEnterprise.description')}</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400">{t('quote')}</p>
        </div>
      </footer>
    </div>
  )
} 