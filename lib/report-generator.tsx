import type { CalculationResult, ScenarioInput } from "@/types/financial"
import { FinancialCalculator } from "./financial-calculator"

export class ReportGenerator {
  static generatePDFReport(scenarioName: string, inputs: ScenarioInput, results: CalculationResult): string {
    const reportData = {
      title: `Financial Scenario Report: ${scenarioName}`,
      generatedAt: new Date().toLocaleDateString(),
      inputs: {
        currentRevenue: FinancialCalculator.formatCurrency(inputs.currentRevenue),
        currentExpenses: FinancialCalculator.formatCurrency(inputs.currentExpenses),
        currentCash: FinancialCalculator.formatCurrency(inputs.currentCash),
        additionalHiring: inputs.additionalHiring,
        additionalMarketing: FinancialCalculator.formatCurrency(inputs.additionalMarketing),
        priceIncrease: `${inputs.priceIncrease}%`,
        monthsToProject: inputs.monthsToProject,
      },
      summary: {
        runwayMonths: results.summary.runwayMonths,
        breakEvenMonth: results.summary.breakEvenMonth || "Never",
        totalRevenue: FinancialCalculator.formatCurrency(results.summary.totalRevenue),
        totalExpenses: FinancialCalculator.formatCurrency(results.summary.totalExpenses),
        totalProfit: FinancialCalculator.formatCurrency(results.summary.totalProfit),
        finalCash: FinancialCalculator.formatCurrency(results.summary.finalCash),
      },
      monthlyData: results.monthlyData.map((data) => ({
        month: data.month,
        revenue: FinancialCalculator.formatCurrency(data.revenue),
        expenses: FinancialCalculator.formatCurrency(data.expenses),
        profit: FinancialCalculator.formatCurrency(data.profit),
        cumulativeCash: FinancialCalculator.formatCurrency(data.cumulativeCash),
      })),
    }

    // Generate HTML report
    const html = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>${reportData.title}</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 40px; color: #333; }
        .header { text-align: center; margin-bottom: 40px; border-bottom: 2px solid #e5e7eb; padding-bottom: 20px; }
        .section { margin-bottom: 30px; }
        .section h2 { color: #1f2937; border-bottom: 1px solid #e5e7eb; padding-bottom: 10px; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 20px 0; }
        .metric { background: #f9fafb; padding: 15px; border-radius: 8px; text-align: center; }
        .metric-value { font-size: 24px; font-weight: bold; color: #1f2937; }
        .metric-label { font-size: 14px; color: #6b7280; margin-top: 5px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e5e7eb; }
        th { background: #f9fafb; font-weight: 600; }
        .positive { color: #059669; }
        .negative { color: #dc2626; }
        .footer { margin-top: 40px; text-align: center; color: #6b7280; font-size: 14px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>${reportData.title}</h1>
        <p>Generated on ${reportData.generatedAt}</p>
    </div>

    <div class="section">
        <h2>Scenario Inputs</h2>
        <div class="grid">
            <div class="metric">
                <div class="metric-value">${reportData.inputs.currentRevenue}</div>
                <div class="metric-label">Monthly Revenue</div>
            </div>
            <div class="metric">
                <div class="metric-value">${reportData.inputs.currentExpenses}</div>
                <div class="metric-label">Monthly Expenses</div>
            </div>
            <div class="metric">
                <div class="metric-value">${reportData.inputs.currentCash}</div>
                <div class="metric-label">Current Cash</div>
            </div>
            <div class="metric">
                <div class="metric-value">${reportData.inputs.additionalHiring}</div>
                <div class="metric-label">Additional Hires</div>
            </div>
            <div class="metric">
                <div class="metric-value">${reportData.inputs.additionalMarketing}</div>
                <div class="metric-label">Marketing Spend</div>
            </div>
            <div class="metric">
                <div class="metric-value">${reportData.inputs.priceIncrease}</div>
                <div class="metric-label">Price Change</div>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>Financial Summary</h2>
        <div class="grid">
            <div class="metric">
                <div class="metric-value">${reportData.summary.runwayMonths}</div>
                <div class="metric-label">Runway (Months)</div>
            </div>
            <div class="metric">
                <div class="metric-value">${reportData.summary.breakEvenMonth}</div>
                <div class="metric-label">Break Even Month</div>
            </div>
            <div class="metric">
                <div class="metric-value ${results.summary.totalProfit > 0 ? "positive" : "negative"}">${reportData.summary.totalProfit}</div>
                <div class="metric-label">Total Profit</div>
            </div>
            <div class="metric">
                <div class="metric-value ${results.summary.finalCash > 0 ? "positive" : "negative"}">${reportData.summary.finalCash}</div>
                <div class="metric-label">Final Cash Position</div>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>Monthly Projections</h2>
        <table>
            <thead>
                <tr>
                    <th>Month</th>
                    <th>Revenue</th>
                    <th>Expenses</th>
                    <th>Profit</th>
                    <th>Cumulative Cash</th>
                </tr>
            </thead>
            <tbody>
                ${reportData.monthlyData
                  .map(
                    (data) => `
                    <tr>
                        <td>Month ${data.month}</td>
                        <td>${data.revenue}</td>
                        <td>${data.expenses}</td>
                        <td class="${results.monthlyData[data.month - 1].profit > 0 ? "positive" : "negative"}">${data.profit}</td>
                        <td class="${results.monthlyData[data.month - 1].cumulativeCash > 0 ? "positive" : "negative"}">${data.cumulativeCash}</td>
                    </tr>
                `,
                  )
                  .join("")}
            </tbody>
        </table>
    </div>

    <div class="footer">
        <p>Generated by CFO Helper - Financial Scenario Planning Tool</p>
    </div>
</body>
</html>
    `

    return html
  }

  static downloadReport(html: string, filename: string) {
    const blob = new Blob([html], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${filename}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  static generateCSVData(results: CalculationResult): string {
    const headers = ["Month", "Revenue", "Expenses", "Profit", "Cumulative Cash"]
    const rows = results.monthlyData.map((data) => [
      `Month ${data.month}`,
      data.revenue.toFixed(2),
      data.expenses.toFixed(2),
      data.profit.toFixed(2),
      data.cumulativeCash.toFixed(2),
    ])

    return [headers, ...rows].map((row) => row.join(",")).join("\n")
  }

  static downloadCSV(csvData: string, filename: string) {
    const blob = new Blob([csvData], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${filename}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  static shareScenario(scenarioName: string, inputs: ScenarioInput, results: CalculationResult): string {
    const shareData = {
      name: scenarioName,
      summary: {
        runway: results.summary.runwayMonths,
        breakEven: results.summary.breakEvenMonth,
        profit: results.summary.totalProfit,
        finalCash: results.summary.finalCash,
      },
      inputs: {
        revenue: inputs.currentRevenue,
        expenses: inputs.currentExpenses,
        cash: inputs.currentCash,
        hiring: inputs.additionalHiring,
        marketing: inputs.additionalMarketing,
        priceChange: inputs.priceIncrease,
      },
    }

    // Create shareable URL with encoded data
    const encodedData = btoa(JSON.stringify(shareData))
    return `${window.location.origin}/shared/${encodedData}`
  }
}
