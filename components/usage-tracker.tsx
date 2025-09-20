"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { BarChart3, FileDown, Calculator, Crown, Zap } from "lucide-react"
import { ScenarioStorage } from "@/lib/scenario-storage"
import type { UsageStats } from "@/types/financial"

interface UsageLimits {
  scenarios: number
  reports: number
  name: string
  price: string
}

const USAGE_PLANS: Record<string, UsageLimits> = {
  free: { scenarios: 5, reports: 2, name: "Free", price: "$0" },
  pro: { scenarios: 50, reports: 25, name: "Pro", price: "$19" },
  enterprise: { scenarios: 999, reports: 999, name: "Enterprise", price: "$99" },
}

export function UsageTracker() {
  const [stats, setStats] = useState<UsageStats>({
    scenariosCreated: 0,
    reportsExported: 0,
    lastUsed: new Date(),
  })
  const [currentPlan] = useState<keyof typeof USAGE_PLANS>("free") // Mock current plan

  useEffect(() => {
    const loadStats = () => {
      const usage = ScenarioStorage.getUsageStats()
      setStats(usage)
    }

    loadStats()
    // Refresh stats every 5 seconds
    const interval = setInterval(loadStats, 5000)
    return () => clearInterval(interval)
  }, [])

  const plan = USAGE_PLANS[currentPlan]
  const scenarioProgress = Math.min((stats.scenariosCreated / plan.scenarios) * 100, 100)
  const reportProgress = Math.min((stats.reportsExported / plan.reports) * 100, 100)

  const isScenarioLimitReached = stats.scenariosCreated >= plan.scenarios
  const isReportLimitReached = stats.reportsExported >= plan.reports

  return (
    <div className="space-y-6">
      {/* Current Plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5" />
              Current Plan: {plan.name}
            </div>
            <Badge variant={currentPlan === "free" ? "secondary" : "default"}>{plan.price}/month</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Scenarios Usage */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calculator className="w-4 h-4" />
                  <span className="text-sm font-medium">Scenarios Created</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {stats.scenariosCreated} / {plan.scenarios === 999 ? "∞" : plan.scenarios}
                </span>
              </div>
              <Progress value={scenarioProgress} className="h-2" />
              {isScenarioLimitReached && (
                <p className="text-xs text-destructive">Scenario limit reached. Upgrade to create more.</p>
              )}
            </div>

            {/* Reports Usage */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileDown className="w-4 h-4" />
                  <span className="text-sm font-medium">Reports Exported</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {stats.reportsExported} / {plan.reports === 999 ? "∞" : plan.reports}
                </span>
              </div>
              <Progress value={reportProgress} className="h-2" />
              {isReportLimitReached && (
                <p className="text-xs text-destructive">Report limit reached. Upgrade to export more.</p>
              )}
            </div>
          </div>

          {/* Last Used */}
          <div className="mt-4 pt-4 border-t">
            <p className="text-xs text-muted-foreground">
              Last used: {stats.lastUsed.toLocaleDateString()} at {stats.lastUsed.toLocaleTimeString()}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Upgrade Options */}
      {currentPlan === "free" && (
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Pro Plan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-2xl font-bold">{USAGE_PLANS.pro.price}/month</div>
              <ul className="space-y-2 text-sm">
                <li>✓ {USAGE_PLANS.pro.scenarios} scenarios per month</li>
                <li>✓ {USAGE_PLANS.pro.reports} report exports</li>
                <li>✓ Advanced charts & analytics</li>
                <li>✓ Priority support</li>
              </ul>
              <Button className="w-full">Upgrade to Pro</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Crown className="w-5 h-5" />
                Enterprise Plan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-2xl font-bold">{USAGE_PLANS.enterprise.price}/month</div>
              <ul className="space-y-2 text-sm">
                <li>✓ Unlimited scenarios</li>
                <li>✓ Unlimited reports</li>
                <li>✓ Team collaboration</li>
                <li>✓ API access</li>
                <li>✓ Custom integrations</li>
              </ul>
              <Button variant="outline" className="w-full bg-transparent">
                Contact Sales
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Usage Analytics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Usage Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold text-chart-1">{stats.scenariosCreated}</div>
              <div className="text-sm text-muted-foreground">Total Scenarios</div>
            </div>
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold text-chart-2">{stats.reportsExported}</div>
              <div className="text-sm text-muted-foreground">Reports Exported</div>
            </div>
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold text-chart-3">
                {stats.scenariosCreated > 0 ? Math.round((stats.reportsExported / stats.scenariosCreated) * 100) : 0}%
              </div>
              <div className="text-sm text-muted-foreground">Export Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
