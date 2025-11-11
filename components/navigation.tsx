"use client"

import { usePathname } from "@/src/i18n/navigation"
import { Link } from "@/src/i18n/navigation"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Home, Clock, MessageCircle } from "lucide-react"
import { LanguageSwitcher } from "@/components/language-switcher"

export function Navigation() {
  const pathname = usePathname()
  const t = useTranslations('Navigation')

  const navItems = [
    { href: "/", label: t('home'), icon: Home },
    { href: "/timeline", label: t('timeline'), icon: Clock },
    { href: "/contact", label: t('contact'), icon: MessageCircle },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            Elon Musk
          </Link>
          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Button
                  key={item.href}
                  asChild
                  variant={pathname === item.href ? "default" : "ghost"}
                  className={cn("flex items-center gap-2", pathname === item.href && "bg-blue-600 hover:bg-blue-700")}
                >
                  <Link href={item.href}>
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                </Button>
              )
            })}
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </nav>
  )
}
