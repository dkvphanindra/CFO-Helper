import { ScenarioList } from "@/components/scenario-list"
import { Calculator } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ScenariosPage() {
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
              <Link href="/dashboard">New Scenario</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Scenarios Content */}
      <main className="container mx-auto px-4 py-8">
        <ScenarioList />
      </main>
    </div>
  )
}
