import { MastraWorkflow, getLocalWorkflow } from ".";
import { Workflow } from "@mastra/core/workflow";
import { Mastra } from "@mastra/core";
import { EventType } from "@ag-ui/client";
import { firstValueFrom, toArray } from "rxjs";

describe("MastraWorkflow", () => {
  const basicWorkflow = new Workflow({
    name: "basic-workflow",
    description: "A simple workflow that echoes the input.",
    steps: [
      {
        name: "start",
        run: async ({ input }) => {
          return { output: input };
        },
      },
    ],
  });

  const mastra = new Mastra({
    workflows: { basic: basicWorkflow },
  });

  it("should run a workflow", async () => {
    const workflowAgent = getLocalWorkflow({
      mastra,
      workflowId: "basic",
    });

    const observable = workflowAgent.run({
      threadId: "thread-1",
      runId: "run-1",
      messages: [{ role: "user", content: "Hello" }],
      tools: [],
    });

    const events = await firstValueFrom(observable.pipe(toArray()));

    expect(events[0].type).toBe(EventType.RUN_STARTED);
    // There will be text events here, but the basic workflow doesn't produce any.
    expect(events[events.length - 1].type).toBe(EventType.RUN_FINISHED);
  });
});
