import type { ScenarioInput, CalculationResult } from "@/types/financial"

export class FinancialCalculator {
  static calculateScenario(input: ScenarioInput): CalculationResult {
    const {
      currentRevenue,
      currentExpenses,
      currentCash,
      additionalHiring,
      additionalMarketing,
      priceIncrease,
      monthsToProject,
    } = input

    const monthlyData = []
    let cumulativeCash = currentCash
    let breakEvenMonth: number | null = null

    // Calculate monthly projections
    for (let month = 1; month <= monthsToProject; month++) {
      // Revenue growth with price increase
      const revenueGrowthRate = 0.05 // 5% monthly growth assumption
      const baseRevenue = currentRevenue * Math.pow(1 + revenueGrowthRate, month - 1)
      const revenue = baseRevenue * (1 + priceIncrease / 100)

      // Expenses with additional costs
      const baseExpenses = currentExpenses
      const hiringCosts = additionalHiring * 8000 // $8k per engineer per month
      const marketingCosts = additionalMarketing
      const expenses = baseExpenses + hiringCosts + marketingCosts

      // Cash flow and profit calculations
      const profit = revenue - expenses
      const cashFlow = profit
      cumulativeCash += cashFlow

      // Track break-even point
      if (breakEvenMonth === null && profit > 0) {
        breakEvenMonth = month
      }

      monthlyData.push({
        month,
        revenue,
        expenses,
        cashFlow,
        profit,
        cumulativeCash,
      })

      // Stop if we run out of cash
      if (cumulativeCash <= 0) {
        break
      }
    }

    // Calculate summary metrics
    const totalRevenue = monthlyData.reduce((sum, data) => sum + data.revenue, 0)
    const totalExpenses = monthlyData.reduce((sum, data) => sum + data.expenses, 0)
    const totalProfit = totalRevenue - totalExpenses
    const runwayMonths = monthlyData.length
    const finalCash = monthlyData[monthlyData.length - 1]?.cumulativeCash || 0

    return {
      monthlyData,
      summary: {
        totalRevenue,
        totalExpenses,
        totalProfit,
        runwayMonths,
        breakEvenMonth,
        finalCash,
      },
    }
  }

  static formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  static formatPercentage(value: number): string {
    return `${value.toFixed(1)}%`
  }
}
