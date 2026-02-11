import { findPackageJSON } from 'node:module';
import { dirname } from 'node:path';
import { SkillsContext, Workspace } from '@mastra/core/workspace';

const packageJsonPath = findPackageJSON(import.meta.url);
const packageDir = dirname(packageJsonPath as string).replace('/.mastra/output', '');
const skillsDir = `${packageDir}/src/mastra/workspaces/skills`;

const entrySkills = [`${skillsDir}/entry/`];
const premiumSkills = [`${skillsDir}/premium/`];

export const userTierWorkspace = new Workspace({
    skills: ({ requestContext }: SkillsContext) => {
        const userTier = requestContext?.get('userTier') as string | undefined;

        // The requestContext is always undefined in the current implementation of Mastra
        console.log({ userTier, requestContext });

        if (userTier !== 'premium') return entrySkills;

        return [
            ...entrySkills,
            ...premiumSkills
        ];
    },
});
