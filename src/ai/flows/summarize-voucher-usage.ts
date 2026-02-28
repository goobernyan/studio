'use server';
/**
 * @fileOverview A Genkit flow for generating a summary of voucher usage and redemption rates.
 *
 * - summarizeVoucherUsage - A function that handles the generation of the voucher usage summary.
 * - SummarizeVoucherUsageInput - The input type for the summarizeVoucherUsage function.
 * - SummarizeVoucherUsageOutput - The return type for the summarizeVoucherUsage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SummarizeVoucherUsageInputSchema = z.object({
  vouchers: z.array(z.object({
    id: z.string().describe('Unique identifier for the voucher.'),
    type: z.enum(['PERCENTAGE_DISCOUNT', 'FIXED_AMOUNT']).describe('The type of discount the voucher offers.'),
    value: z.number().describe('The discount value (e.g., 10 for 10% or 10 for $10).'),
    status: z.enum(['ACTIVE', 'EXPIRED', 'USED']).describe('The current status of the voucher.'),
    creationDate: z.string().datetime().describe('ISO date string of when the voucher was created.'),
    redemptionDate: z.string().datetime().nullable().describe('ISO date string of when the voucher was redeemed, or null if not redeemed.'),
    campaignName: z.string().optional().describe('Optional: The name of the marketing campaign this voucher belongs to.'),
  })).describe('An array of voucher usage data to be analyzed.'),
});

export type SummarizeVoucherUsageInput = z.infer<typeof SummarizeVoucherUsageInputSchema>;

const SummarizeVoucherUsageOutputSchema = z.object({
  overallSummary: z.string().describe('A concise paragraph summarizing the overall voucher usage and performance.'),
  keyMetrics: z.object({
    totalVouchersGenerated: z.number().describe('Total number of vouchers generated.'),
    totalVouchersRedeemed: z.number().describe('Total number of vouchers that have been successfully redeemed.'),
    redemptionRatePercentage: z.number().describe('The overall redemption rate as a percentage (e.g., 65.5).'),
    averageValueRedeemed: z.number().describe('The average value of redeemed vouchers.'),
  }).describe('Key quantitative metrics related to voucher usage.'),
  trendsAndInsights: z.array(z.string()).describe('A bulleted list of key trends observed and insights gained from the data.'),
  campaignPerformanceHighlights: z.array(z.object({
    campaignName: z.string().describe('The name of the campaign.'),
    redemptionRate: z.number().describe('Redemption rate for this campaign.'),
    performanceSummary: z.string().describe('A brief summary of this campaign\'s performance.'),
  })).describe('Highlights of individual campaign performance, if campaign data is available.'),
  recommendations: z.array(z.string()).describe('Actionable recommendations for future voucher campaigns based on the analysis.'),
});

export type SummarizeVoucherUsageOutput = z.infer<typeof SummarizeVoucherUsageOutputSchema>;

const summarizeVoucherUsagePrompt = ai.definePrompt({
  name: 'summarizeVoucherUsagePrompt',
  input: { schema: SummarizeVoucherUsageInputSchema },
  output: { schema: SummarizeVoucherUsageOutputSchema },
  prompt: `You are an expert marketing analyst specializing in promotional campaigns. Your task is to analyze the provided voucher usage data and provide a comprehensive summary, highlighting key trends, campaign performance, and actionable recommendations.

Here is the raw voucher usage data:
{{{JSON.stringify vouchers}}}

Please provide your analysis in the following structured JSON format. Ensure all numerical fields are calculated accurately and redemption rates are percentages.`,
});

const summarizeVoucherUsageFlow = ai.defineFlow(
  {
    name: 'summarizeVoucherUsageFlow',
    inputSchema: SummarizeVoucherUsageInputSchema,
    outputSchema: SummarizeVoucherUsageOutputSchema,
  },
  async (input) => {
    const { output } = await summarizeVoucherUsagePrompt(input);
    return output!;
  }
);

export async function summarizeVoucherUsage(input: SummarizeVoucherUsageInput): Promise<SummarizeVoucherUsageOutput> {
  return summarizeVoucherUsageFlow(input);
}
