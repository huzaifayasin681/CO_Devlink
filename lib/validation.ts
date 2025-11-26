import { z } from 'zod';

export const GitHubRepoSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  description: z.string().nullable(),
  html_url: z.string().url(),
  stargazers_count: z.number().min(0),
  forks_count: z.number().min(0),
  language: z.string().nullable(),
  topics: z.array(z.string()),
  updated_at: z.string(),
  private: z.boolean(),
});

export const AddReposSchema = z.object({
  repos: z.array(GitHubRepoSchema),
});

export const UpdateProjectSchema = z.object({
  id: z.number(),
  name: z.string().min(1).max(100),
  description: z.string().max(500),
});

export const DeleteProjectSchema = z.object({
  id: z.number(),
});

export const ToggleVisibilitySchema = z.object({
  id: z.number(),
  showInPortfolio: z.boolean(),
});

export const GuestbookEntrySchema = z.object({
  name: z.string().min(1).max(50),
  message: z.string().min(1).max(500),
});
