"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Twitter, ExternalLink, MessageCircle, Building } from "lucide-react"
import { useTranslations } from 'next-intl'

export default function ContactPage() {
  const t = useTranslations('ContactPage')

  const handleTwitterClick = () => {
    window.open("https://twitter.com/elonmusk", "_blank")
  }

  const socialLinks = [
    {
      name: t('links.twitter.name'),
      handle: t('links.twitter.handle'),
      url: "https://twitter.com/elonmusk",
      icon: Twitter,
      description: t('links.twitter.description'),
      color: "blue",
    },
    {
      name: t('links.tesla.name'),
      handle: t('links.tesla.handle'),
      url: "https://tesla.com",
      icon: Building,
      description: t('links.tesla.description'),
      color: "red",
    },
    {
      name: t('links.spacex.name'),
      handle: t('links.spacex.handle'),
      url: "https://spacex.com",
      icon: Building,
      description: t('links.spacex.description'),
      color: "purple",
    },
    {
      name: t('links.neuralink.name'),
      handle: t('links.neuralink.handle'),
      url: "https://neuralink.com",
      icon: Building,
      description: t('links.neuralink.description'),
      color: "cyan",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Primary Contact Card */}
        <div className="max-w-2xl mx-auto mb-16">
          <Card className="bg-gradient-to-br from-blue-900 to-blue-800 border-blue-700">
            <CardHeader className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-blue-600 flex items-center justify-center mb-4">
                <Twitter className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-2xl text-white">{t('primaryContact')}</CardTitle>
              <p className="text-blue-200">{t('bestWay')}</p>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-blue-100">
                {t('twitterDescription')}
              </p>
              <Button
                onClick={handleTwitterClick}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg"
                size="lg"
              >
                <Twitter className="w-5 h-5 mr-2" />
                {t('followButton')}
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Social Links Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <h2 className="col-span-full text-2xl font-bold text-center mb-8">{t('companies')}</h2>
          {socialLinks.map((link, index) => {
            const Icon = link.icon
            return (
              <Card key={index} className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-colors">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full bg-${link.color}-600 flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-white">{link.name}</CardTitle>
                      <p className="text-gray-400">{link.handle}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">{link.description}</p>
                  <Button variant="outline" onClick={() => window.open(link.url, "_blank")} className="w-full">
                    {t('visitWebsite')}
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Contact Guidelines */}
        <Card className="bg-gray-900 border-gray-800 max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl text-white flex items-center gap-2">
              <MessageCircle className="w-6 h-6" />
              {t('contactGuidelines')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-blue-400 mb-2">{t('whatToExpect')}</h3>
                <ul className="space-y-2 text-gray-300">
                  {t.raw('expectations').map((expectation: string, index: number) => (
                    <li key={index}>{expectation}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-green-400 mb-2">{t('bestPractices')}</h3>
                <ul className="space-y-2 text-gray-300">
                  {t.raw('practices').map((practice: string, index: number) => (
                    <li key={index}>{practice}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 p-4 bg-yellow-900/20 border border-yellow-700 rounded-lg">
              <p className="text-yellow-200">
                <strong>Note:</strong> {t('note')}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Quote */}
        <div className="text-center mt-16">
          <blockquote className="text-2xl italic text-gray-300 max-w-3xl mx-auto">
            {t('inspirationalQuote')}
          </blockquote>
          <p className="text-gray-400 mt-4">- Elon Musk</p>
        </div>
      </div>
    </div>
  )
}
