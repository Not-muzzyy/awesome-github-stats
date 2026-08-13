/**
 * Life-Stats Data Schema
 * 
 * Zod validation for the life-stats.json structure.
 * Shared between API route validation and generator page form.
 */

import { z } from 'zod/v4';

export const GymDataSchema = z.object({
  type: z.literal('gym'),
  title: z.string().default('Gym Streak'),
  currentStreak: z.number().int().min(0),
  longestStreak: z.number().int().min(0),
  totalWorkouts: z.number().int().min(0),
  lastWorkout: z.string().optional(),
  weeklyGoal: z.number().int().min(1).max(7).default(5),
  weeklyProgress: z.array(z.boolean()).max(7).optional(),
});

export const GamingDataSchema = z.object({
  type: z.literal('gaming'),
  title: z.string().default('Gaming Stats'),
  totalHours: z.number().min(0),
  currentGame: z.string().optional(),
  currentGameHours: z.number().min(0).optional(),
  steamId: z.string().optional(),
  topGames: z.array(z.object({
    name: z.string(),
    hours: z.number().min(0),
  })).max(5).optional(),
});

export const ReadingDataSchema = z.object({
  type: z.literal('reading'),
  title: z.string().default('Reading Progress'),
  booksRead: z.number().int().min(0),
  booksGoal: z.number().int().min(1).default(12),
  currentBook: z.string().optional(),
  currentProgress: z.number().min(0).max(100).optional(),
  pagesRead: z.number().int().min(0).optional(),
  animeWatched: z.number().int().min(0).optional(),
  animeGoal: z.number().int().min(1).optional(),
});

export const LearningDataSchema = z.object({
  type: z.literal('learning'),
  title: z.string().default('Currently Learning'),
  topics: z.array(z.object({
    name: z.string(),
    progress: z.number().min(0).max(100),
    icon: z.string().optional(),
  })).min(1).max(5),
  streakDays: z.number().int().min(0).optional(),
});

export const CardDataSchema = z.discriminatedUnion('type', [
  GymDataSchema,
  ReadingDataSchema,
  GamingDataSchema,
  LearningDataSchema,
]);

export const LifeStatsSchema = z.object({
  username: z.string().min(1),
  cards: z.array(CardDataSchema).min(1).max(6),
});

export type GymData = z.infer<typeof GymDataSchema>;
export type GamingData = z.infer<typeof GamingDataSchema>;
export type ReadingData = z.infer<typeof ReadingDataSchema>;
export type LearningData = z.infer<typeof LearningDataSchema>;
export type CardData = z.infer<typeof CardDataSchema>;
export type LifeStats = z.infer<typeof LifeStatsSchema>;
