import type { Lesson, Module } from './types';
import { m01 } from './modules/m01';
import { m02 } from './modules/m02';
import { m03 } from './modules/m03';
import { m04 } from './modules/m04';
import { m05 } from './modules/m05';
import { m06 } from './modules/m06';
import { m07 } from './modules/m07';
import { m08 } from './modules/m08';
import { m09 } from './modules/m09';
import { m10 } from './modules/m10';
import { m11 } from './modules/m11';
import { m12 } from './modules/m12';

export * from './types';

export const MODULES: Module[] = [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12];

export type FlatLesson = { lesson: Lesson; module: Module; index: number; moduleLessonIndex: number };

export const FLAT_LESSONS: FlatLesson[] = MODULES.flatMap((module) =>
  module.lessons.map((lesson, moduleLessonIndex) => ({
    lesson,
    module,
    moduleLessonIndex,
    index: 0,
  })),
).map((item, index) => ({ ...item, index }));

export const LESSON_COUNT = FLAT_LESSONS.length;

export function getLesson(id: string | undefined | null): FlatLesson {
  return FLAT_LESSONS.find((item) => item.lesson.id === id) ?? FLAT_LESSONS[0];
}

export function getNeighbours(id: string): { prev: FlatLesson | null; next: FlatLesson | null } {
  const i = FLAT_LESSONS.findIndex((item) => item.lesson.id === id);
  return {
    prev: i > 0 ? FLAT_LESSONS[i - 1] : null,
    next: i >= 0 && i < FLAT_LESSONS.length - 1 ? FLAT_LESSONS[i + 1] : null,
  };
}

export function moduleProgress(module: Module, completed: string[]): number {
  return module.lessons.filter((lesson) => completed.includes(lesson.id)).length;
}

export const QUICK_TABS: { label: string; lessonId: string; moduleId: string }[] = [
  { label: 'Belajar', lessonId: 'mengapa-testbed', moduleId: 'fondasi' },
  { label: 'Arsitektur', lessonId: 'empat-segmen', moduleId: 'arsitektur' },
  { label: 'Serangan', lessonId: 'lima-skenario', moduleId: 'serangan' },
  { label: 'Jadwal', lessonId: 'sepuluh-minggu', moduleId: 'jadwal' },
  { label: 'Checklist', lessonId: 'lima-fase', moduleId: 'checklist' },
];
