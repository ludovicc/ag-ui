import { AbstractAgent } from "@ag-ui/client";
import type { Mastra } from "@mastra/core";
import { RuntimeContext } from "@mastra/core/runtime-context";
import { MastraClient } from "@mastra/client-js";
import { MastraWorkflow } from "./workflow";

export interface GetRemoteWorkflowsOptions {
  mastraClient: MastraClient;
  resourceId?: string;
}

export async function getRemoteWorkflows({
  mastraClient,
  resourceId,
}: GetRemoteWorkflowsOptions): Promise<Record<string, AbstractAgent>> {
  const workflows = await mastraClient.getWorkflows();

  return Object.entries(workflows).reduce(
    (acc, [workflowId]) => {
      const workflow = mastraClient.getWorkflow(workflowId);

      acc[workflowId] = new MastraWorkflow({
        agentId: workflowId,
        workflow,
        resourceId,
      });

      return acc;
    },
    {} as Record<string, AbstractAgent>,
  );
}

export interface GetLocalWorkflowsOptions {
  mastra: Mastra;
  resourceId?: string;
  runtimeContext?: RuntimeContext;
}

export function getLocalWorkflows({
  mastra,
  resourceId,
  runtimeContext,
}: GetLocalWorkflowsOptions): Record<string, AbstractAgent> {
  const workflows = mastra.getWorkflows() || {};

  return Object.entries(workflows).reduce(
    (acc, [workflowId, workflow]) => {
      acc[workflowId] = new MastraWorkflow({
        agentId: workflowId,
        workflow,
        resourceId,
        runtimeContext,
      });
      return acc;
    },
    {} as Record<string, AbstractAgent>,
  );
}

export interface GetLocalWorkflowOptions {
  mastra: Mastra;
  workflowId: string;
  resourceId?: string;
  runtimeContext?: RuntimeContext;
}

export function getLocalWorkflow({
  mastra,
  workflowId,
  resourceId,
  runtimeContext,
}: GetLocalWorkflowOptions) {
  const workflow = mastra.getWorkflow(workflowId);
  if (!workflow) {
    throw new Error(`Workflow ${workflowId} not found`);
  }
  return new MastraWorkflow({
    agentId: workflowId,
    workflow,
    resourceId,
    runtimeContext,
  }) as AbstractAgent;
}
