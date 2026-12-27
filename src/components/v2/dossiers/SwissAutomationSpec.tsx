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
    <div className="rounded-[4px] border border-[#8e6f54]/25 bg-[#f7f1e6]/75 p-5 sm:p-6">
      <div className="flex flex-col gap-3.5 border-b border-[#8e6f54]/18 pb-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-sans text-base font-semibold text-oxblood-ink">
            Credit Risk Automation Workflows — PT Superbank Indonesia
          </h3>
          <span className="font-mono text-xs text-graphite">
            {activeWorkflow.cadence} · {activeWorkflow.stack.join(" · ")}
          </span>
        </div>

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
                className={`focus-on-cream cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-burgundy bg-burgundy text-linen"
                    : "border-[#8e6f54]/30 bg-sheet text-oxblood-ink hover:border-burgundy hover:text-burgundy"
                }`}
              >
                {wf.name}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 max-w-4xl text-sm leading-relaxed text-graphite">
        {activeWorkflow.summary}
      </p>

      {/* 4-Stage Horizontal Pipeline */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {activeWorkflow.stages.map((stage, idx) => {
          const isCurrent = idx === activeStageIdx;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStageIdx(idx)}
              className={`focus-on-cream group relative flex cursor-pointer flex-col justify-between rounded-[4px] border p-3.5 text-left transition-colors ${
                isCurrent
                  ? "border-burgundy bg-sheet shadow-xs"
                  : "border-[#8e6f54]/20 bg-sheet/80 hover:border-burgundy/50"
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span
                  className={
                    isCurrent ? "font-semibold text-burgundy" : "text-graphite"
                  }
                >
                  0{idx + 1}
                </span>
                <span className="text-graphite">{stage.tool}</span>
              </div>

              <div className="mt-3">
                <p className="font-sans text-sm font-semibold text-oxblood-ink">
                  {stage.label}
                </p>
                <p className="mt-0.5 text-xs text-graphite">{stage.role}</p>
              </div>

              {idx < activeWorkflow.stages.length - 1 && (
                <ArrowRight
                  className="pointer-events-none absolute -right-2.5 top-1/2 z-10 hidden h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-[#f7f1e6] text-burgundy lg:block"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail */}
      <p className="mt-4 border-t border-[#8e6f54]/18 pt-3.5 text-sm leading-relaxed text-oxblood-ink">
        <strong className="font-semibold text-burgundy">
          {activeStage.label}:{" "}
        </strong>
        <span className="text-graphite">{activeStage.detail}</span>
      </p>

      {/* Confidentiality Notice */}
      <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-graphite">
        <ShieldAlert
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-burgundy"
          aria-hidden="true"
        />
        <p>
          Illustrative architecture pattern only — stages use anonymized
          synthetic descriptions; proprietary banking thresholds, schemas, and
          customer records are excluded.
        </p>
      </div>
    </div>
  );
}
