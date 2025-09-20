"use client"
import { useState } from "react"
import type React from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Share, FileText, Table, Link, Copy, Check } from "lucide-react"
import { ReportGenerator } from "@/lib/report-generator"
import { ScenarioStorage } from "@/lib/scenario-storage"
import type { ScenarioInput, CalculationResult } from "@/types/financial"

interface ExportDialogProps {
  scenarioName: string
  inputs: ScenarioInput
  results: CalculationResult
  trigger?: React.ReactNode
}

export function ExportDialog({ scenarioName, inputs, results, trigger }: ExportDialogProps) {
  const [open, setOpen] = useState(false)
  const [reportName, setReportName] = useState(scenarioName || "Financial Scenario Report")
  const [shareUrl, setShareUrl] = useState("")
  const [copied, setCopied] = useState(false)

  const handleExportHTML = () => {
    const html = ReportGenerator.generatePDFReport(reportName, inputs, results)
    ReportGenerator.downloadReport(html, reportName)
    ScenarioStorage.incrementReportExport()
    setOpen(false)
  }

  const handleExportCSV = () => {
    const csv = ReportGenerator.generateCSVData(results)
    ReportGenerator.downloadCSV(csv, reportName)
    ScenarioStorage.incrementReportExport()
    setOpen(false)
  }

  const handleGenerateShareLink = () => {
    const url = ReportGenerator.shareScenario(reportName, inputs, results)
    setShareUrl(url)
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy link:", err)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline">
            <Share className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Export & Share Report</DialogTitle>
          <DialogDescription>Download your financial scenario report or generate a shareable link</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="report-name">Report Name</Label>
            <Input
              id="report-name"
              value={reportName}
              onChange={(e) => setReportName(e.target.value)}
              placeholder="Enter report name..."
            />
          </div>

          <Tabs defaultValue="download" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="download">Download</TabsTrigger>
              <TabsTrigger value="share">Share</TabsTrigger>
            </TabsList>

            <TabsContent value="download" className="space-y-3">
              <Button onClick={handleExportHTML} className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                Download HTML Report
              </Button>
              <Button onClick={handleExportCSV} variant="outline" className="w-full justify-start bg-transparent">
                <Table className="w-4 h-4 mr-2" />
                Download CSV Data
              </Button>
              <p className="text-xs text-muted-foreground">
                HTML reports include charts and formatting. CSV files contain raw data for analysis.
              </p>
            </TabsContent>

            <TabsContent value="share" className="space-y-3">
              {!shareUrl ? (
                <Button onClick={handleGenerateShareLink} className="w-full">
                  <Link className="w-4 h-4 mr-2" />
                  Generate Share Link
                </Button>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Input value={shareUrl} readOnly className="text-xs" />
                    <Button size="sm" onClick={handleCopyLink}>
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Share this link with investors, partners, or team members to show your financial projections.
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  )
}
