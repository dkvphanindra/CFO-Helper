"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { TrendingUp, TrendingDown, DollarSign, Calendar, Save } from "lucide-react"
import { FinancialCalculator } from "@/lib/financial-calculator"
import { ScenarioStorage } from "@/lib/scenario-storage"
import { ExportDialog } from "@/components/export-dialog"
import type { ScenarioInput, CalculationResult } from "@/types/financial"

export function FinancialDashboard() {
  const [inputs, setInputs] = useState<ScenarioInput>({
    currentRevenue: 50000,
    currentExpenses: 40000,
    currentCash: 100000,
    additionalHiring: 0,
    additionalMarketing: 0,
    priceIncrease: 0,
    monthsToProject: 12,
  })

  const [results, setResults] = useState<CalculationResult | null>(null)
  const [scenarioName, setScenarioName] = useState("")

  // Calculate results whenever inputs change
  useEffect(() => {
    const calculated = FinancialCalculator.calculateScenario(inputs)
    setResults(calculated)
  }, [inputs])

  const updateInput = (key: keyof ScenarioInput, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }))
  }

  const saveScenario = () => {
    if (!results || !scenarioName.trim()) return

    const scenario = {
      id: Date.now().toString(),
      name: scenarioName,
      createdAt: new Date(),
      updatedAt: new Date(),
      ...inputs,
      projectedRevenue: results.monthlyData.map((d) => d.revenue),
      projectedExpenses: results.monthlyData.map((d) => d.expenses),
      projectedCashFlow: results.monthlyData.map((d) => d.cashFlow),
      projectedProfit: results.monthlyData.map((d) => d.profit),
      runwayMonths: results.summary.runwayMonths,
      breakEvenMonth: results.summary.breakEvenMonth,
    }

    ScenarioStorage.saveScenario(scenario)
    setScenarioName("")
  }

  const chartData =
    results?.monthlyData.map((data) => ({
      month: `Month ${data.month}`,
      revenue: Math.round(data.revenue),
      expenses: Math.round(data.expenses),
      profit: Math.round(data.profit),
      cash: Math.round(data.cumulativeCash),
    })) || []

  return (
    <div className="space-y-6">
      {/* Input Controls */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Current Financial State */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Current Financial State
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Monthly Revenue</Label>
              <Input
                type="number"
                value={inputs.currentRevenue}
                onChange={(e) => updateInput("currentRevenue", Number(e.target.value))}
                className="text-lg"
              />
              <p className="text-sm text-muted-foreground">
                {FinancialCalculator.formatCurrency(inputs.currentRevenue)}/month
              </p>
            </div>

            <div className="space-y-2">
              <Label>Monthly Expenses</Label>
              <Input
                type="number"
                value={inputs.currentExpenses}
                onChange={(e) => updateInput("currentExpenses", Number(e.target.value))}
                className="text-lg"
              />
              <p className="text-sm text-muted-foreground">
                {FinancialCalculator.formatCurrency(inputs.currentExpenses)}/month
              </p>
            </div>

            <div className="space-y-2">
              <Label>Current Cash</Label>
              <Input
                type="number"
                value={inputs.currentCash}
                onChange={(e) => updateInput("currentCash", Number(e.target.value))}
                className="text-lg"
              />
              <p className="text-sm text-muted-foreground">
                {FinancialCalculator.formatCurrency(inputs.currentCash)} available
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Scenario Adjustments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Scenario Adjustments
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label>Additional Engineers to Hire: {inputs.additionalHiring}</Label>
              <Slider
                value={[inputs.additionalHiring]}
                onValueChange={([value]) => updateInput("additionalHiring", value)}
                max={10}
                step={1}
                className="w-full"
              />
              <p className="text-sm text-muted-foreground">
                +{FinancialCalculator.formatCurrency(inputs.additionalHiring * 8000)}/month
              </p>
            </div>

            <div className="space-y-3">
              <Label>
                Additional Marketing Spend: {FinancialCalculator.formatCurrency(inputs.additionalMarketing)}
              </Label>
              <Slider
                value={[inputs.additionalMarketing]}
                onValueChange={([value]) => updateInput("additionalMarketing", value)}
                max={50000}
                step={1000}
                className="w-full"
              />
            </div>

            <div className="space-y-3">
              <Label>Price Increase: {inputs.priceIncrease}%</Label>
              <Slider
                value={[inputs.priceIncrease]}
                onValueChange={([value]) => updateInput("priceIncrease", value)}
                min={-50}
                max={100}
                step={5}
                className="w-full"
              />
            </div>

            <div className="space-y-3">
              <Label>Projection Period: {inputs.monthsToProject} months</Label>
              <Slider
                value={[inputs.monthsToProject]}
                onValueChange={([value]) => updateInput("monthsToProject", value)}
                min={3}
                max={36}
                step={1}
                className="w-full"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Results Summary */}
      {results && (
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Runway</p>
                  <p className="text-2xl font-bold">{results.summary.runwayMonths}</p>
                  <p className="text-xs text-muted-foreground">months</p>
                </div>
                <Calendar className="w-8 h-8 text-chart-1" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Break Even</p>
                  <p className="text-2xl font-bold">
                    {results.summary.breakEvenMonth ? `M${results.summary.breakEvenMonth}` : "Never"}
                  </p>
                  <p className="text-xs text-muted-foreground">month</p>
                </div>
                {results.summary.breakEvenMonth ? (
                  <TrendingUp className="w-8 h-8 text-chart-2" />
                ) : (
                  <TrendingDown className="w-8 h-8 text-destructive" />
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Profit</p>
                  <p className="text-2xl font-bold">
                    {FinancialCalculator.formatCurrency(results.summary.totalProfit)}
                  </p>
                  <Badge variant={results.summary.totalProfit > 0 ? "default" : "destructive"} className="text-xs">
                    {results.summary.totalProfit > 0 ? "Profitable" : "Loss"}
                  </Badge>
                </div>
                <DollarSign className="w-8 h-8 text-chart-3" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Final Cash</p>
                  <p className="text-2xl font-bold">{FinancialCalculator.formatCurrency(results.summary.finalCash)}</p>
                  <Badge variant={results.summary.finalCash > 0 ? "default" : "destructive"} className="text-xs">
                    {results.summary.finalCash > 0 ? "Positive" : "Depleted"}
                  </Badge>
                </div>
                <TrendingUp className="w-8 h-8 text-chart-4" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Charts */}
      {results && chartData.length > 0 && (
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Revenue vs Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    formatter={(value: number) => [FinancialCalculator.formatCurrency(value), ""]}
                    labelClassName="text-foreground"
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                  <Line type="monotone" dataKey="expenses" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Monthly Profit & Cash Flow</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    formatter={(value: number) => [FinancialCalculator.formatCurrency(value), ""]}
                    labelClassName="text-foreground"
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="profit" fill="hsl(var(--chart-3))" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Save Scenario */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Input
              placeholder="Enter scenario name..."
              value={scenarioName}
              onChange={(e) => setScenarioName(e.target.value)}
              className="flex-1"
            />
            <Button onClick={saveScenario} disabled={!scenarioName.trim()}>
              <Save className="w-4 h-4 mr-2" />
              Save Scenario
            </Button>
            {results && (
              <ExportDialog scenarioName={scenarioName || "Financial Scenario"} inputs={inputs} results={results} />
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
