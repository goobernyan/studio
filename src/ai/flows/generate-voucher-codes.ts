'use server';
/**
 * @fileOverview A Genkit flow for generating unique, alphanumeric voucher codes.
 *
 * - generateVoucherCodes - A function that handles the voucher code generation process.
 * - GenerateVoucherCodesInput - The input type for the generateVoucherCodes function.
 * - GenerateVoucherCodesOutput - The return type for the generateVoucherCodes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVoucherCodesInputSchema = z.object({
  template: z
    .string()
    .describe(
      'A description of the voucher code characteristics, e.g., "8 characters, alphanumeric, mixed case", "10 digits, numbers only".'
    ),
  quantity: z
    .number()
    .int()
    .positive()
    .max(100)
    .describe('The number of unique voucher codes to generate (max 100).'),
});
export type GenerateVoucherCodesInput = z.infer<
  typeof GenerateVoucherCodesInputSchema
>;

const GenerateVoucherCodesOutputSchema = z.object({
  voucherCodes: z
    .array(z.string())
    .describe('An array of unique, alphanumeric voucher codes generated.'),
});
export type GenerateVoucherCodesOutput = z.infer<
  typeof GenerateVoucherCodesOutputSchema
>;

export async function generateVoucherCodes(
  input: GenerateVoucherCodesInput
): Promise<GenerateVoucherCodesOutput> {
  return generateVoucherCodesFlow(input);
}

const generateVoucherCodesPrompt = ai.definePrompt({
  name: 'generateVoucherCodesPrompt',
  input: {schema: GenerateVoucherCodesInputSchema},
  output: {schema: GenerateVoucherCodesOutputSchema},
  prompt: `You are a helpful assistant that specializes in generating unique voucher codes.

Generate {{quantity}} unique, alphanumeric voucher codes based on the following template description:

Template: "{{{template}}}"

Ensure that all generated codes are distinct and strictly adhere to the characteristics described in the template. The codes should only contain alphanumeric characters.

Return the codes as a JSON array of strings in the 'voucherCodes' field.`,
});

const generateVoucherCodesFlow = ai.defineFlow(
  {
    name: 'generateVoucherCodesFlow',
    inputSchema: GenerateVoucherCodesInputSchema,
    outputSchema: GenerateVoucherCodesOutputSchema,
  },
  async input => {
    const {output} = await generateVoucherCodesPrompt(input);
    if (!output) {
      throw new Error('Failed to generate voucher codes.');
    }
    return output;
  }
);
