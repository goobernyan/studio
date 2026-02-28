"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { summarizeVoucherUsage, type SummarizeVoucherUsageOutput } from "@/ai/flows/summarize-voucher-usage";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Loader2, TrendingUp, Users, Target, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";

// Mock data for analysis
const MOCK_DATA = [
  { id: "1", type: "PERCENTAGE_DISCOUNT" as const, value: 20, status: "USED" as const, creationDate: "2024-01-01T10:00:00Z", redemptionDate: "2024-01-10T12:00:00Z", campaignName: "NewYear2024" },
  { id: "2", type: "PERCENTAGE_DISCOUNT" as const, value: 20, status: "ACTIVE" as const, creationDate: "2024-01-01T10:00:00Z", redemptionDate: null, campaignName: "NewYear2024" },
  { id: "3", type: "FIXED_AMOUNT" as const, value: 50, status: "USED" as const, creationDate: "2024-01-05T09:00:00Z", redemptionDate: "2024-01-20T18:00:00Z", campaignName: "VIP_Special" },
  { id: "4", type: "FIXED_AMOUNT" as const, value: 15, status: "EXPIRED" as const, creationDate: "2023-12-01T10:00:00Z", redemptionDate: null, campaignName: "WinterKickoff" },
];

export function UsageReport() {
  const { toast } = useToast();
  const [summary, setSummary] = React.useState<SummarizeVoucherUsageOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  async function generateSummary() {
    setIsLoading(true);
    try {
      const result = await summarizeVoucherUsage({ vouchers: MOCK_DATA });
      setSummary(result);
      toast({
        title: "Analysis Complete",
        description: "AI-powered insights have been generated based on current data.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Could not generate usage summary at this time.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-headline font-bold">Usage Analysis</h2>
          <p className="text-muted-foreground">Detailed reporting and AI insights.</p>
        </div>
        <Button onClick={generateSummary} disabled={isLoading} className="shadow-lg">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
            </>
          ) : (
            <>
              <BrainCircuit className="mr-2 h-4 w-4" /> Generate AI Insights
            </>
          )}
        </Button>
      </div>

      {!summary ? (
        <Card className="border-dashed border-2 bg-muted/20">
          <CardContent className="py-20 flex flex-col items-center justify-center text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Lightbulb className="h-6 w-6 text-primary" />
            </div>
            <div className="max-w-md">
              <h3 className="font-semibold text-lg">No Insights Generated Yet</h3>
              <p className="text-muted-foreground">
                Click the button above to have our AI analyze your voucher performance trends and provide recommendations.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 animate-in fade-in duration-500">
          <Card className="bg-primary/5 border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Performance Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed">{summary.overallSummary}</p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="bg-white shadow-sm border-none">
              <CardContent className="pt-6">
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-1">Total Generated</div>
                <div className="text-2xl font-bold">{summary.keyMetrics.totalVouchersGenerated}</div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm border-none">
              <CardContent className="pt-6">
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-1">Redeemed</div>
                <div className="text-2xl font-bold">{summary.keyMetrics.totalVouchersRedeemed}</div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm border-none">
              <CardContent className="pt-6">
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-1">Redemption Rate</div>
                <div className="text-2xl font-bold">{summary.keyMetrics.redemptionRatePercentage}%</div>
                <Progress value={summary.keyMetrics.redemptionRatePercentage} className="h-1 mt-2" />
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm border-none">
              <CardContent className="pt-6">
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-1">Avg. Value</div>
                <div className="text-2xl font-bold">${summary.keyMetrics.averageValueRedeemed.toFixed(2)}</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-white shadow-sm border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Trends & Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {summary.trendsAndInsights.map((insight, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      {insight}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {summary.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      {rec}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}