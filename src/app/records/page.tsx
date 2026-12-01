"use client";

import { useEffect, useState } from "react";
import { Avatar } from "@/components/Avatar";
import { Screen } from "@/components/Screen";
import { StrokePreview } from "@/components/StrokePreview";
import { useActiveLearner } from "@/components/useActiveLearner";
import * as catalogue from "@/lib/catalogue";
import { problemFeedback } from "@/lib/feedback";
import * as profiles from "@/lib/profiles";
import * as records from "@/lib/records";
import * as stages from "@/lib/stages";
import type { AttemptRecord, Ending, Learner, LessonRecord, Stage } from "@/lib/types";

// "Practice history" (in the place of the prototype's S5). For one child:
// every start of a lesson, and under it every attempt with its actual
// strokes, step, outcome, result and the problems seen (FR-REC-001 to
// FR-REC-010). The SRS's progress summary is a later phase and is not here.

/** The name of a stage, from lib/stages.ts. */
function stageName(stage: Stage): string {
  return stages.info(stage).name;
}

const ENDING: Record<Ending, string> = {
  inProgress: "In progress",
  completed: "Completed",
  endedAtLimit: "Ended at the attempt limit",
  endedAtMax: "Ended at the most attempts allowed",
  endedIdle: "Ended after no drawing",
  unfinished: "Left unfinished",
};

const OUTCOME = { passed: "Passed", notPassed: "Not passed", interrupted: "Interrupted" } as const;
const PILL = {
  passed: "bg-mint-deep text-green",
  notPassed: "bg-peach-deep text-coral",
  interrupted: "bg-butter text-butter-ink",
} as const;

interface LessonStory {
  record: LessonRecord;
  attempts: AttemptRecord[];
}

export default function PracticeRecords() {
  const { learner: active, ready } = useActiveLearner();
  const [learners, setLearners] = useState<Learner[]>([]);
  const [shown, setShown] = useState<Learner | null>(null);
  const [lessons, setLessons] = useState<LessonStory[]>([]);

  useEffect(() => {
    const all = profiles.learners();
    setLearners(all);
    if (!ready) return;
    // Keep the child already shown; otherwise show the one practising, or else the first.
    setShown((current) => {
      if (current !== null) return current;
      if (active !== null) return active;
      if (all.length > 0) return all[0];
      return null;
    });
  }, [ready, active]);

  useEffect(() => {
    if (shown === null) return;
    const stories: LessonStory[] = records
      .lessonRecords(shown.id)
      .reverse()
      .map((record) => {
        const story: LessonStory = { record: record, attempts: records.attempts(shown.id, record.id) };
        return story;
      });
    setLessons(stories);
  }, [shown]);

  return (
    <Screen
      title="Practice history"
      back="/grown-ups"
      right={
        <div className="flex gap-2">
          {learners.map((learner, i) => {
            const isShown = shown !== null && learner.id === shown.id;
            return (
            <button
              key={learner.id}
              onClick={() => setShown(learner)}
              aria-label={`Show child ${i + 1}`}
              aria-pressed={isShown}
              className={`rounded-2xl p-1 ${isShown ? "border-2 border-edge" : "border-2 border-transparent"}`}
            >
              <Avatar avatar={learner.avatar} size="sm" selected={isShown} />
            </button>
            );
          })}
        </div>
      }
    >
      {/* A plain note. It has no "i" in a ring, which on the Lesson ready screen is a button. */}
      <p className="mt-6 rounded-2xl bg-panel px-5 py-4 text-xl">This shows practice, not an assessment.</p>

      <div>
        {lessons.length === 0 && shown !== null && (
          <p className="mt-6 text-center text-xl text-muted">{shown.avatar} has no lessons yet.</p>
        )}
        {lessons.map((story) => {
          const record = story.record;
          const attempts = story.attempts;
          const lesson = catalogue.lesson(record.lesson);
          return (
            <section key={record.id} className="mt-4 rounded-3xl border-2 border-edge p-5">
              <h2 className="font-sans text-lg font-bold">
                {lesson.name} lesson
                <span className="ml-2 text-sm font-normal text-muted">
                  {new Date(record.startedAt).toLocaleString()}
                </span>
              </h2>
              <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-3">
                <Item label="How it ended" value={ENDING[record.ending]} />
                <Item label="Started at" value={stageName(record.start)} />
                <Item label="Furthest step" value={stageName(record.furthest)} />
                <Item
                  label="Passes (outline / endpoints / own)"
                  value={`${record.passes.T} / ${record.passes.E} / ${record.passes.I}`}
                />
                <Item label="Extensions" value={record.extensions} />
                <Item
                  label="Go-back suggestions"
                  value={
                    record.suggestions.length === 0
                      ? "None"
                      : record.suggestions.map((s) => `${stageName(s.from)}: ${s.response}`).join("; ")
                  }
                />
              </dl>
              <ol className="mt-3 space-y-2">
                {attempts.map((attempt, i) => (
                  <li key={attempt.id} className="flex gap-4 rounded-2xl bg-panel p-3">
                    <StrokePreview strokes={attempt.strokes} figure={lesson.figure} size="sm" />
                    <div className="text-sm">
                      <p className="font-bold">
                        Attempt {i + 1}: {stageName(attempt.stage)}
                      </p>
                      <p className="mt-1">
                        <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${PILL[attempt.outcome]}`}>
                          {OUTCOME[attempt.outcome]}
                        </span>
                        {attempt.result !== null &&
                          ` Result ${Math.round(attempt.result)} (pass mark ${attempt.settings.stagePass})`}
                      </p>
                      <p className="text-muted">
                        {attempt.stage === "I" ? "Drawn without a guide" : "Drawn with a guide"},{" "}
                        {attempt.strokes.length} {attempt.strokes.length === 1 ? "stroke" : "strokes"},{" "}
                        {new Date(attempt.endedAt).toLocaleTimeString()}
                      </p>
                      {attempt.problems.length > 0 && (
                        <ul className="mt-1 list-disc pl-5 text-muted">
                          {attempt.problems.map((o, j) => (
                            <li key={j}>
                              {PROBLEM_TEXT[o.problem.kind]}
                              {o.corrected && " (corrected later in the attempt)"}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
                {attempts.length === 0 && <li className="text-sm text-muted">No attempts were saved.</li>}
              </ol>
            </section>
          );
        })}
      </div>
    </Screen>
  );
}

/** How a problem reads to an adult. The child's wording is in lib/feedback.ts. */
const PROBLEM_TEXT = {
  missedPart: "A part of the shape was not drawn.",
  missedEndpoint: "The line did not reach an endpoint.",
  offFigure: problemFeedback("offFigure").message,
  tooSmall: "The drawing was very small.",
  stretched: "The drawing was the right shape, but too wide or too tall.",
} as const;

interface ItemProps {
  label: string;
  value: string | number;
}

function Item({ label, value }: ItemProps) {
  return (
    <div>
      <dt className="text-xs font-bold tracking-wide text-muted uppercase">{label}</dt>
      <dd className="font-bold">{value}</dd>
    </div>
  );
}
