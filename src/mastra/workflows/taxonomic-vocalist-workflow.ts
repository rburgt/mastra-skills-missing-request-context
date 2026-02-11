import { createStep, createWorkflow } from '@mastra/core/workflows';
import { z } from 'zod';

const tierStep = createStep({
    id: 'tier-step',
    inputSchema: z.object({
        query: z.string(),
        tier: z.enum(['entry', 'premium']).prefault('entry')
    }),
    outputSchema: z.string(),
    execute: async ({inputData, requestContext}) => {
        requestContext.set('tier', inputData.tier);
        return inputData.query;
    }
})

const taxonomicVocalistStep = createStep({
    id: 'taxonomic-vocalist-step',
    inputSchema: z.string(),
    outputSchema: z.string(),
    execute: async ({inputData, mastra, requestContext}) => {
        const result = await mastra.getAgentById('taxonomic-vocalist-agent').generate(inputData, {
            requestContext
        });
        return result.text;
    }
})

export const taxonomicVocalistWorkflow = createWorkflow({
    inputSchema: z.object({
        query: z.string(),
        tier: z.enum(['entry', 'premium']).prefault('entry')
    }),
    outputSchema: z.string(),
    id: 'taxonomic-vocalist-workflow',
    description: 'Workflow that demonstrates how to use request context',
}).then(tierStep).then(taxonomicVocalistStep);

taxonomicVocalistWorkflow.commit()