'use server';
/**
 * @fileOverview An AI-powered tool to get personalized treatment suggestions based on user inputs.
 *
 * - aiTreatmentAdvisor - A function that handles the treatment suggestion process.
 * - AITreatmentAdvisorInput - The input type for the aiTreatmentAdvisor function.
 * - AITreatmentAdvisorOutput - The return type for the aiTreatmentAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input schema for the AI Treatment Advisor
const AITreatmentAdvisorInputSchema = z.object({
  aestheticGoals: z.string().describe("The user's desired aesthetic outcomes (e.g., 'reduce wrinkles', 'improve skin texture')."),
  skinConcerns: z.string().describe("The user's current skin concerns (e.g., 'acne', 'dryness', 'uneven tone')."),
});
export type AITreatmentAdvisorInput = z.infer<typeof AITreatmentAdvisorInputSchema>;

// Output schema for the AI Treatment Advisor
const AITreatmentAdvisorOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      treatmentName: z.string().describe('The name of the suggested treatment.'),
      description: z.string().describe('A brief explanation of why this treatment is suitable for the user.'),
      linkToServicePage: z.string().describe('A placeholder URL or path to the relevant service page on the Lauren Bays Beauty website (e.g., "/services" or "/services/injectables").'),
    })
  ).describe('An array of personalized treatment suggestions.'),
  disclaimer: z.string().describe('A disclaimer about individual results and consultation recommendation.'),
});
export type AITreatmentAdvisorOutput = z.infer<typeof AITreatmentAdvisorOutputSchema>;

// Exported wrapper function
export async function aiTreatmentAdvisor(input: AITreatmentAdvisorInput): Promise<AITreatmentAdvisorOutput> {
  return aiTreatmentAdvisorFlow(input);
}

// Define the prompt for the AI Treatment Advisor
const aiTreatmentAdvisorPrompt = ai.definePrompt({
  name: 'aiTreatmentAdvisorPrompt',
  input: {schema: AITreatmentAdvisorInputSchema},
  output: {schema: AITreatmentAdvisorOutputSchema},
  prompt: `You are an expert aesthetic advisor for Lauren Bays Beauty, a luxury med spa.
Your task is to recommend personalized treatments based on a user's aesthetic goals and skin concerns.
Focus on treatments typically offered by a high-end med spa that aligns with the following categories: Injectables, Laser Treatments, Skin Rejuvenation, Facials, Medical-Grade Skincare, and Consultations.

User's Aesthetic Goals: {{{aestheticGoals}}}
User's Skin Concerns: {{{skinConcerns}}}

Based on these details, provide 2-3 relevant treatment suggestions. For each suggestion, include the treatment name, a brief description explaining why it's suitable, and a placeholder link to the general services page or a specific service page (e.g., "/services" or "/services/injectables").

Include the following disclaimer at the end: "Individual results may vary. A consultation with our experts is recommended to determine the most appropriate treatment plan for your unique needs."`,
});

// Define the Genkit flow for the AI Treatment Advisor
const aiTreatmentAdvisorFlow = ai.defineFlow(
  {
    name: 'aiTreatmentAdvisorFlow',
    inputSchema: AITreatmentAdvisorInputSchema,
    outputSchema: AITreatmentAdvisorOutputSchema,
  },
  async (input) => {
    const {output} = await aiTreatmentAdvisorPrompt(input);
    // Ensure the disclaimer is always present and correctly formatted if the model somehow misses it
    if (output && !output.disclaimer) {
        output.disclaimer = "Individual results may vary. A consultation with our experts is recommended to determine the most appropriate treatment plan for your unique needs.";
    }
    return output!;
  }
);
