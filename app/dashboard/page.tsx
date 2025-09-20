import { FinancialDashboard } from "@/components/financial-dashboard"
import { Calculator } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <Calculator className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground">CFO Helper Dashboard</h1>
              <p className="text-sm text-muted-foreground">Simulate financial scenarios and forecast outcomes</p>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="container mx-auto px-4 py-8">
        <FinancialDashboard />
      </main>
    </div>
  )
}
