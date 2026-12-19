"use client";

import { useState } from "react";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { AUTOMATION_WORKFLOWS } from "@/data/portfolio";

export function AutomationPipeline() {
  const [activeWorkflowId, setActiveWorkflowId] = useState(
    AUTOMATION_WORKFLOWS[0].id
  );
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const activeWorkflow =
    AUTOMATION_WORKFLOWS.find((wf) => wf.id === activeWorkflowId) ??
    AUTOMATION_WORKFLOWS[0];

  const activeStage =
    activeWorkflow.stages[activeStageIdx] ?? activeWorkflow.stages[0];

  const handleSelectWorkflow = (id: (typeof AUTOMATION_WORKFLOWS)[number]["id"]) => {
    setActiveWorkflowId(id);
    setActiveStageIdx(0);
  };

  return (
    <div className="border-y border-paper-hairline bg-paper-card p-6 sm:p-8">
      {/* Workflow header & underline tabs */}
      <div className="flex flex-col gap-5 border-b border-paper-hairline pb-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h4 className="font-display text-lg font-semibold text-paper-ink">
            Interactive Workflow Architecture
          </h4>
          <span className="font-mono text-xs text-paper-muted">
            {activeWorkflow.cadence} cadence · {activeWorkflow.stack.join(" · ")}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Credit risk automation workflows"
          className="flex flex-wrap gap-x-6 gap-y-2.5"
        >
          {AUTOMATION_WORKFLOWS.map((wf) => {
            const isSelected = wf.id === activeWorkflow.id;
            return (
              <button
                key={wf.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectWorkflow(wf.id)}
                className={`border-b-2 pb-1.5 text-sm transition-colors ${
                  isSelected
                    ? "border-paper-signal font-medium text-paper-ink"
                    : "border-transparent text-paper-muted hover:text-paper-ink"
                }`}
              >
                {wf.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected workflow summary */}
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-paper-muted">
        {activeWorkflow.summary}
      </p>

      {/* 4-stage schematic */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {activeWorkflow.stages.map((stage, idx) => {
          const isCurrent = idx === activeStageIdx;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStageIdx(idx)}
              className={`group relative flex flex-col justify-between border p-4 text-left transition-colors ${
                isCurrent
                  ? "border-paper-signal bg-paper"
                  : "border-paper-hairline bg-paper-card hover:border-paper-hairline-strong"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isCurrent ? "text-paper-signal" : "text-paper-muted"
                  }`}
                >
                  Step 0{idx + 1}
                </span>
                <span className="font-mono text-[11px] text-paper-muted">
                  {stage.tool}
                </span>
              </div>

              <div className="mt-4">
                <p className="font-display text-sm font-semibold text-paper-ink">
                  {stage.label}
                </p>
                <p className="mt-0.5 text-xs text-paper-muted">{stage.role}</p>
              </div>

              {idx < activeWorkflow.stages.length - 1 && (
                <ArrowRight
                  className="pointer-events-none absolute -right-2.5 top-1/2 z-10 hidden h-3.5 w-3.5 -translate-y-1/2 bg-paper-card text-paper-muted lg:block"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected stage detail */}
      <div className="mt-5 flex flex-col justify-between gap-2 border-t border-paper-hairline pt-4 sm:flex-row sm:items-baseline">
        <p className="text-sm leading-relaxed text-paper-ink">
          <span className="font-medium">{activeStage.label}:</span>{" "}
          <span className="text-paper-muted">{activeStage.detail}</span>
        </p>
      </div>

      {/* Confidentiality & synthetic disclosure */}
      <div className="mt-5 flex items-start gap-2.5 border-t border-paper-hairline pt-4 text-xs leading-relaxed text-paper-muted">
        <ShieldAlert
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-paper-signal"
          aria-hidden="true"
        />
        <p>
          Anonymized architecture pattern only. Workflow stages use synthetic
          descriptions — proprietary bank thresholds, schemas, partner records,
          and customer data are omitted.
        </p>
      </div>
    </div>
  );
}
