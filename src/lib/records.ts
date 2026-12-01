// M10 Attempt Record. Lesson records and attempt records, kept per learner.
// Only Lesson Control writes here; the Practice story reads.

import * as storage from "./storage";
import type { AttemptRecord, DrawingStage, Ending, LessonRecord, NewAttempt, Stage, SuggestionResponse } from "./types";

/** The interface Lesson Control needs. Tests pass an in-memory version. */
export interface RecordStore {
  startLesson(learner: string, lesson: string, start: Stage): string;
  saveAttempt(recordId: string, attempt: NewAttempt): void;
  recordPass(recordId: string, stage: DrawingStage): void;
  recordExtension(recordId: string): void;
  offerSuggestion(recordId: string, from: DrawingStage, at: number): number;
  answerSuggestion(recordId: string, index: number, response: SuggestionResponse, stage: DrawingStage | null): void;
  endLesson(recordId: string, ending: Ending, furthest: Stage): void;
}

function open(recordId: string): LessonRecord {
  const record = storage.get<LessonRecord>("lessonRecord", recordId);
  if (record === null) throw new Error("unknownRecord");
  // After a lesson ends, its record never changes (FR-REC-009).
  if (record.ending !== "inProgress") throw new Error("lessonEnded");
  return record;
}

function write(record: LessonRecord): void {
  storage.put("lessonRecord", record.id, record, record.learner);
}

export const records: RecordStore = {
  // A new record every time, even for a lesson started before, so earlier
  // attempts are kept.
  startLesson(learner: string, lesson: string, start: Stage): string {
    // One lesson runs at a time. A lesson still marked in progress was cut
    // off (the page was closed or reloaded), so it is closed as unfinished.
    for (const stale of storage.list<LessonRecord>("lessonRecord", learner)) {
      if (stale.ending === "inProgress") {
        stale.ending = "unfinished";
        write(stale);
      }
    }
    const record: LessonRecord = {
      id: storage.newId(),
      learner: learner,
      lesson: lesson,
      start: start,
      furthest: start,
      passes: { T: 0, E: 0, I: 0 },
      extensions: 0,
      ending: "inProgress",
      suggestions: [],
      startedAt: Date.now(),
    };
    write(record);
    return record.id;
  },

  saveAttempt(recordId: string, attempt: NewAttempt): void {
    const record = open(recordId);
    const id = storage.newId();
    const saved: AttemptRecord = {
      id: id,
      lessonRecordId: recordId,
      lesson: attempt.lesson,
      stage: attempt.stage,
      outcome: attempt.outcome,
      result: attempt.result,
      problems: attempt.problems,
      settings: attempt.settings,
      strokes: attempt.strokes,
      endedAt: attempt.endedAt,
    };
    storage.put("attempt", id, saved, record.learner);
  },

  recordPass(recordId: string, stage: DrawingStage): void {
    const record = open(recordId);
    record.passes[stage] += 1;
    write(record);
  },

  recordExtension(recordId: string): void {
    const record = open(recordId);
    record.extensions += 1;
    write(record);
  },

  offerSuggestion(recordId: string, from: DrawingStage, at: number): number {
    const record = open(recordId);
    record.suggestions.push({ from: from, offeredAt: at, response: "pending", stage: null });
    write(record);
    return record.suggestions.length - 1;
  },

  answerSuggestion(recordId: string, index: number, response: SuggestionResponse, stage: DrawingStage | null): void {
    const record = open(recordId);
    const suggestion = record.suggestions[index];
    if (suggestion === undefined) throw new Error("unknownSuggestion");
    if (suggestion.response !== "pending") throw new Error("alreadyAnswered");
    suggestion.response = response;
    if (response === "accepted") {
      suggestion.stage = stage;
    } else {
      suggestion.stage = null;
    }
    write(record);
  },

  endLesson(recordId: string, ending: Ending, furthest: Stage): void {
    const record = open(recordId);
    record.ending = ending;
    record.furthest = furthest;
    write(record);
  },
};

/** A learner's lesson records, oldest first. */
export function lessonRecords(learner: string): LessonRecord[] {
  return storage.list<LessonRecord>("lessonRecord", learner).sort((a, b) => a.startedAt - b.startedAt);
}

/** The attempts of one lesson record, oldest first. */
export function attempts(learner: string, recordId: string): AttemptRecord[] {
  return storage
    .list<AttemptRecord>("attempt", learner)
    .filter((a) => a.lessonRecordId === recordId)
    .sort((a, b) => a.endedAt - b.endedAt);
}
