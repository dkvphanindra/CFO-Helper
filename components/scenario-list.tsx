"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { MoreHorizontal, Trash2, Copy, Calendar, TrendingUp, TrendingDown } from "lucide-react"
import { ScenarioStorage } from "@/lib/scenario-storage"
import { FinancialCalculator } from "@/lib/financial-calculator"
import type { FinancialScenario } from "@/types/financial"
import Link from "next/link"

export function ScenarioList() {
  const [scenarios, setScenarios] = useState<FinancialScenario[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [deleteScenario, setDeleteScenario] = useState<FinancialScenario | null>(null)

  useEffect(() => {
    loadScenarios()
  }, [])

  const loadScenarios = () => {
    const stored = ScenarioStorage.getAllScenarios()
    setScenarios(stored.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()))
  }

  const handleDelete = (scenario: FinancialScenario) => {
    ScenarioStorage.deleteScenario(scenario.id)
    loadScenarios()
    setDeleteScenario(null)
  }

  const handleDuplicate = (scenario: FinancialScenario) => {
    const duplicate = {
      ...scenario,
      id: Date.now().toString(),
      name: `${scenario.name} (Copy)`,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    ScenarioStorage.saveScenario(duplicate)
    loadScenarios()
  }

  const filteredScenarios = scenarios.filter((scenario) =>
    scenario.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Saved Scenarios</h2>
          <p className="text-muted-foreground">Manage and compare your financial projections</p>
        </div>
        <Button asChild>
          <Link href="/dashboard">Create New Scenario</Link>
        </Button>
      </div>

      {/* Search */}
      <div className="max-w-md">
        <Input placeholder="Search scenarios..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
      </div>

      {/* Scenarios Grid */}
      {filteredScenarios.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No scenarios found</h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm ? "Try adjusting your search terms" : "Create your first financial scenario to get started"}
            </p>
            <Button asChild>
              <Link href="/dashboard">Create Scenario</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredScenarios.map((scenario) => (
            <Card key={scenario.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg truncate">{scenario.name}</CardTitle>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(scenario.updatedAt)}
                    </p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleDuplicate(scenario)}>
                        <Copy className="w-4 h-4 mr-2" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setDeleteScenario(scenario)} className="text-destructive">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <p className="text-xs text-muted-foreground">Runway</p>
                    <p className="text-lg font-semibold">{scenario.runwayMonths}m</p>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <p className="text-xs text-muted-foreground">Break Even</p>
                    <p className="text-lg font-semibold">
                      {scenario.breakEvenMonth ? `M${scenario.breakEvenMonth}` : "Never"}
                    </p>
                  </div>
                </div>

                {/* Scenario Details */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Revenue:</span>
                    <span>{FinancialCalculator.formatCurrency(scenario.currentRevenue)}/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Expenses:</span>
                    <span>{FinancialCalculator.formatCurrency(scenario.currentExpenses)}/mo</span>
                  </div>
                  {scenario.additionalHiring > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">New Hires:</span>
                      <Badge variant="secondary">{scenario.additionalHiring}</Badge>
                    </div>
                  )}
                  {scenario.priceIncrease !== 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Price Change:</span>
                      <Badge variant={scenario.priceIncrease > 0 ? "default" : "destructive"}>
                        {scenario.priceIncrease > 0 ? "+" : ""}
                        {scenario.priceIncrease}%
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Profitability Indicator */}
                <div className="flex items-center justify-center pt-2">
                  {scenario.breakEvenMonth ? (
                    <Badge variant="default" className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      Profitable
                    </Badge>
                  ) : (
                    <Badge variant="destructive" className="flex items-center gap-1">
                      <TrendingDown className="w-3 h-3" />
                      Loss Making
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteScenario} onOpenChange={() => setDeleteScenario(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Scenario</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{deleteScenario?.name}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteScenario && handleDelete(deleteScenario)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
