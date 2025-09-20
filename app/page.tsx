"use client"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calculator, TrendingUp, Users, DollarSign } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <Calculator className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">CFO Helper</h1>
                <p className="text-sm text-muted-foreground">Financial scenario planning made simple</p>
              </div>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/scenarios">View Scenarios</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Make Smarter Financial Decisions</h2>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Simulate budget scenarios and see clear outcomes. Perfect for startup founders, students, and small business
            owners who need to answer tough financial questions.
          </p>
          <Button size="lg" className="text-lg px-8 py-3" asChild>
            <Link href="/dashboard">
              Start Planning
              <TrendingUp className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-chart-1/10 rounded-lg mx-auto mb-4">
              <DollarSign className="w-6 h-6 text-chart-1" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Budget Scenarios</h3>
            <p className="text-muted-foreground text-sm">
              Adjust spending, hiring, and pricing to see the impact on your runway and profitability.
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-chart-2/10 rounded-lg mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-chart-2" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Clear Forecasts</h3>
            <p className="text-muted-foreground text-sm">
              Get visual charts and reports that show exactly what happens to your finances.
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-chart-3/10 rounded-lg mx-auto mb-4">
              <Users className="w-6 h-6 text-chart-3" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Easy Sharing</h3>
            <p className="text-muted-foreground text-sm">
              Export professional reports to share with investors, partners, or your team.
            </p>
          </Card>
        </div>

        {/* Example Questions */}
        <div className="bg-muted/30 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-semibold mb-6">Answer Questions Like:</h3>
          <div className="grid md:grid-cols-3 gap-4 text-left">
            <div className="bg-card p-4 rounded-lg border">
              <p className="text-foreground font-medium">"If I hire 2 more engineers, can I survive 6 months?"</p>
            </div>
            <div className="bg-card p-4 rounded-lg border">
              <p className="text-foreground font-medium">
                "If we spend ₹10,000 extra on marketing, what's left for prizes?"
              </p>
            </div>
            <div className="bg-card p-4 rounded-lg border">
              <p className="text-foreground font-medium">
                "If I increase product price by 10%, what happens to profit?"
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
