import type { Chapter, Topic } from '../../types/syllabus';
import { CHAPTER_1 } from './ch1';
import { CHAPTER_2 } from './ch2';
import { CHAPTER_3 } from './ch3';
import { CHAPTER_4 } from './ch4';
import { CHAPTER_5 } from './ch5';

export const CHAPTERS: Chapter[] = [CHAPTER_1, CHAPTER_2, CHAPTER_3, CHAPTER_4, CHAPTER_5];

export const ALL_TOPICS: Topic[] = CHAPTERS.flatMap((c) => c.topics);

export const TOPIC_MAP: Record<string, Topic> = Object.fromEntries(
  ALL_TOPICS.map((t) => [t.id, t]),
);

export const TOTAL_TOPICS = ALL_TOPICS.length; // 26 official topics
export const TOTAL_MCQS = ALL_TOPICS.reduce((sum, t) => sum + t.mcqs.length, 0);
