import type { FinancialScenario } from "@/types/financial"

// Local storage management for scenarios (can be upgraded to database later)
export class ScenarioStorage {
  private static STORAGE_KEY = "cfo-helper-scenarios"
  private static USAGE_KEY = "cfo-helper-usage"

  static saveScenario(scenario: FinancialScenario): void {
    const scenarios = this.getAllScenarios()
    const existingIndex = scenarios.findIndex((s) => s.id === scenario.id)

    if (existingIndex >= 0) {
      scenarios[existingIndex] = scenario
    } else {
      scenarios.push(scenario)
    }

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(scenarios))
    this.incrementUsage("scenariosCreated")
  }

  static getAllScenarios(): FinancialScenario[] {
    if (typeof window === "undefined") return []

    const stored = localStorage.getItem(this.STORAGE_KEY)
    if (!stored) return []

    try {
      const scenarios = JSON.parse(stored)
      return scenarios.map((s: any) => ({
        ...s,
        createdAt: new Date(s.createdAt),
        updatedAt: new Date(s.updatedAt),
      }))
    } catch {
      return []
    }
  }

  static getScenario(id: string): FinancialScenario | null {
    const scenarios = this.getAllScenarios()
    return scenarios.find((s) => s.id === id) || null
  }

  static deleteScenario(id: string): void {
    const scenarios = this.getAllScenarios().filter((s) => s.id !== id)
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(scenarios))
  }

  static getUsageStats() {
    if (typeof window === "undefined") {
      return { scenariosCreated: 0, reportsExported: 0, lastUsed: new Date() }
    }

    const stored = localStorage.getItem(this.USAGE_KEY)
    if (!stored) {
      return { scenariosCreated: 0, reportsExported: 0, lastUsed: new Date() }
    }

    try {
      const stats = JSON.parse(stored)
      return {
        ...stats,
        lastUsed: new Date(stats.lastUsed),
      }
    } catch {
      return { scenariosCreated: 0, reportsExported: 0, lastUsed: new Date() }
    }
  }

  private static incrementUsage(metric: "scenariosCreated" | "reportsExported"): void {
    const stats = this.getUsageStats()
    stats[metric]++
    stats.lastUsed = new Date()
    localStorage.setItem(this.USAGE_KEY, JSON.stringify(stats))
  }

  static incrementReportExport(): void {
    this.incrementUsage("reportsExported")
  }
}
