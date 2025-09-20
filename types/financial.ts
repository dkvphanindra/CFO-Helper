export interface FinancialScenario {
  id: string
  name: string
  createdAt: Date
  updatedAt: Date

  // Input parameters
  currentRevenue: number
  currentExpenses: number
  currentCash: number

  // Scenario adjustments
  additionalHiring: number
  additionalMarketing: number
  priceIncrease: number // percentage

  // Time horizon
  monthsToProject: number

  // Calculated results
  projectedRevenue: number[]
  projectedExpenses: number[]
  projectedCashFlow: number[]
  projectedProfit: number[]
  runwayMonths: number
  breakEvenMonth: number | null
}

export interface ScenarioInput {
  currentRevenue: number
  currentExpenses: number
  currentCash: number
  additionalHiring: number
  additionalMarketing: number
  priceIncrease: number
  monthsToProject: number
}

export interface CalculationResult {
  monthlyData: {
    month: number
    revenue: number
    expenses: number
    cashFlow: number
    profit: number
    cumulativeCash: number
  }[]
  summary: {
    totalRevenue: number
    totalExpenses: number
    totalProfit: number
    runwayMonths: number
    breakEvenMonth: number | null
    finalCash: number
  }
}

export interface UsageStats {
  scenariosCreated: number
  reportsExported: number
  lastUsed: Date
}
