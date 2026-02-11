import { Mastra } from '@mastra/core/mastra';
import { taxonomicVocalistAgent } from './agents/taxonomic-vocalist-agent';
import { LibSQLStore } from '@mastra/libsql';
import { taxonomicVocalistWorkflow } from './workflows/taxonomic-vocalist-workflow';

export const mastra = new Mastra({
    agents: {taxonomicVocalistAgent},
    workflows: {taxonomicVocalistWorkflow},
    storage: new LibSQLStore({
        id: "mastra-storage",
        url: "file:./mastra.db",
    }),
});
