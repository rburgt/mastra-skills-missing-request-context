import { Agent } from '@mastra/core/agent';
import { userTierWorkspace } from '../workspaces/user-tier-workspace';

export const taxonomicVocalistAgent = new Agent({
  id: 'taxonomic-vocalist-agent',
  name: 'Taxonomic Vocalist Agent',
  instructions: `
      - You are an expert in animal noises and how they sound in different languages.
      - Use skills to answer the user's question. 
      - If you don't know the answer, say you don't know instead of making something up.
`,
  model: 'google/gemini-2.5-flash',
  workspace: userTierWorkspace
});