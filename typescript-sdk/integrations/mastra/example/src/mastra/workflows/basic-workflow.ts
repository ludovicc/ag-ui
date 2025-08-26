import { Workflow } from "@mastra/core/workflow";
import { openai } from "@ai-sdk/openai";

export const basicWorkflow = new Workflow({
  name: "basic-workflow",
  description: "A simple workflow that echoes the input.",
  llm: openai("gpt-4o-mini"),
  steps: [
    {
      name: "start",
      run: async ({ input }) => {
        return { output: input };
      },
    },
  ],
});
