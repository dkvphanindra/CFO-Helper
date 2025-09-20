"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Calculator, BarChart3, FileText } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Calculator },
  { name: "Scenarios", href: "/scenarios", icon: FileText },
  { name: "Usage", href: "/usage", icon: BarChart3 },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="flex items-center gap-1">
      {navigation.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href

        return (
          <Button
            key={item.name}
            variant={isActive ? "default" : "ghost"}
            size="sm"
            asChild
            className={cn("flex items-center gap-2", isActive && "bg-primary text-primary-foreground")}
          >
            <Link href={item.href}>
              <Icon className="w-4 h-4" />
              {item.name}
            </Link>
          </Button>
        )
      })}
    </nav>
  )
}
