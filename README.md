# mastra-skills-missing-request-context

This is a minimal reproduction repository demonstrating an issue with Mastra where `requestContext` is always `undefined` when passed to the `skills` callback function in a Workspace.

## Description

### Expected Behavior

When using a `Workspace` with a dynamic `skills` callback, the `requestContext` parameter should contain the context data that was set in previous workflow steps or passed via `agent.generate()`.

In this example, we expect:
1. The workflow sets `tier` in `requestContext` via `requestContext.set('tier', inputData.tier)`
2. The agent is called with `requestContext` passed as an option
3. The workspace's `skills` callback receives the `requestContext` with `userTier` available
4. Skills are dynamically selected based on the user's tier (entry users get chicken sounds, premium users also get cow sounds)

### Actual Behavior

The `requestContext` parameter in the `skills` callback is always `undefined`, making it impossible to dynamically select skills based on request-level context.

```typescript
// In src/mastra/workspaces/user-tier-workspace.ts
export const userTierWorkspace = new Workspace({
    skills: ({ requestContext }: SkillsContext) => {
        const userTier = requestContext?.get('userTier') as string | undefined;

        // The requestContext is always undefined in the current implementation of Mastra
        console.log({ userTier, requestContext }); // Output: { userTier: undefined, requestContext: undefined }

        if (userTier !== 'premium') return entrySkills;
        return [...entrySkills, ...premiumSkills];
    },
});
```

## Steps to Reproduce

### 1. Install dependencies

```shell
npm install
```

### 2. Start the development server

```shell
npm run dev
```

### 3. Open Mastra Studio

Open [http://localhost:4111](http://localhost:4111) in your browser.

### 4. Run the workflow

1. Navigate to the **Workflows** section
2. Select `taxonomic-vocalist-workflow`
3. Execute the workflow with the following input:
   ```json
   {
     "query": "How does a cow sound in Dutch?",
     "tier": "premium"
   }
   ```

### 5. Observe the issue

Check the terminal where the dev server is running. You will see the console output:

```
{ userTier: undefined, requestContext: undefined }
```

The agent will not have access to the "cow" skill because `requestContext` is undefined, even though:
- The tier was set to `"premium"` in the workflow input
- The workflow step correctly calls `requestContext.set('tier', inputData.tier)`
- The agent is called with `{ requestContext }` option

## Environment

- **Node version**: >= 22.13.0 (see `engines` in package.json)
- **Package manager**: npm
- **OS**: macOS
- **Mastra version**: `@mastra/core@^1.2.0`
- **Other relevant packages**:
  - `@mastra/libsql@^1.2.0`
  - `mastra@^1.2.0` (CLI)

## Project Structure

```
src/mastra/
├── index.ts                          # Mastra instance configuration
├── agents/
│   └── taxonomic-vocalist-agent.ts   # Agent using the workspace
├── workspaces/
│   └── user-tier-workspace.ts        # Workspace with dynamic skills (bug location)
│   └── skills/
│       ├── entry/chicken/SKILL.md    # Entry-tier skill
│       └── premium/cow/SKILL.md      # Premium-tier skill
└── workflows/
    └── taxonomic-vocalist-workflow.ts # Workflow that sets requestContext
```
