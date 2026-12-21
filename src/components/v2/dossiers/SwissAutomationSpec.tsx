"use client";

import { useState } from "react";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { AUTOMATION_WORKFLOWS } from "@/data/portfolio";

export function SwissAutomationSpec() {
  const [activeWorkflowId, setActiveWorkflowId] = useState(
    AUTOMATION_WORKFLOWS[0].id
  );
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const activeWorkflow =
    AUTOMATION_WORKFLOWS.find((wf) => wf.id === activeWorkflowId) ??
    AUTOMATION_WORKFLOWS[0];

  const activeStage =
    activeWorkflow.stages[activeStageIdx] ?? activeWorkflow.stages[0];

  const handleSelectWorkflow = (
    id: (typeof AUTOMATION_WORKFLOWS)[number]["id"]
  ) => {
    setActiveWorkflowId(id);
    setActiveStageIdx(0);
  };

  return (
    <div className="border border-obsidian bg-desk p-5 sm:p-7">
      {/* Blueprint Header */}
      <div className="flex flex-col gap-4 border-b border-obsidian/15 pb-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block h-2 w-2 bg-crimson"
              aria-hidden="true"
            />
            <h3 className="font-display text-xl font-bold tracking-[0.04em] text-obsidian uppercase">
              Interactive Workflow Spec Sheet
            </h3>
          </div>
          <span className="font-mono text-xs text-graphite">
            {activeWorkflow.cadence} cadence ·{" "}
            {activeWorkflow.stack.join(" · ")}
          </span>
        </div>

        {/* 5 Verified Workflow Selector Buttons */}
        <div
          role="tablist"
          aria-label="Credit risk automation workflows"
          className="flex flex-wrap gap-2"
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
                className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                  isSelected
                    ? "border-crimson bg-crimson font-medium text-sheet"
                    : "border-obsidian/20 bg-sheet text-obsidian hover:border-obsidian"
                }`}
              >
                {wf.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Workflow Summary */}
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-graphite">
        {activeWorkflow.summary}
      </p>

      {/* 4-Stage Interactive Blueprint Pipeline */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {activeWorkflow.stages.map((stage, idx) => {
          const isCurrent = idx === activeStageIdx;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStageIdx(idx)}
              className={`group relative flex cursor-pointer flex-col justify-between border p-4 text-left transition-colors ${
                isCurrent
                  ? "border-crimson bg-sheet shadow-xs"
                  : "border-obsidian/15 bg-sheet/80 hover:border-obsidian/45"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] font-semibold tabular-nums ${
                    isCurrent ? "text-crimson" : "text-graphite"
                  }`}
                >
                  STAGE 0{idx + 1}
                </span>
                <span className="font-mono text-[11px] text-graphite">
                  {stage.tool}
                </span>
              </div>

              <div className="mt-4">
                <p className="font-sans text-sm font-semibold text-obsidian">
                  {stage.label}
                </p>
                <p className="mt-0.5 text-xs text-graphite">{stage.role}</p>
              </div>

              {idx < activeWorkflow.stages.length - 1 && (
                <ArrowRight
                  className="pointer-events-none absolute -right-2.5 top-1/2 z-10 hidden h-3.5 w-3.5 -translate-y-1/2 bg-desk text-obsidian lg:block"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Stage Execution Detail */}
      <div className="mt-5 border-t border-obsidian/15 pt-4">
        <p className="text-sm leading-relaxed text-obsidian">
          <span className="font-mono text-xs font-semibold text-crimson uppercase">
            {activeStage.label} —{" "}
          </span>
          <span className="text-graphite">{activeStage.detail}</span>
        </p>
      </div>

      {/* Mandatory Synthetic Confidentiality Notice */}
      <div className="mt-5 flex items-start gap-2.5 border border-obsidian/12 bg-warm px-4 py-3 text-xs leading-relaxed text-obsidian">
        <ShieldAlert
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-crimson"
          aria-hidden="true"
        />
        <p>
          <strong>Confidentiality Notice:</strong> Illustrative architecture
          &amp; synthetic stage pattern only — proprietary banking thresholds,
          internal schemas, partner details, and customer records are excluded.
        </p>
      </div>
    </div>
  );
}
