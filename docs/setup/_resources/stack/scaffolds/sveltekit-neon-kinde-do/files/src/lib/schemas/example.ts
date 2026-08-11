import { z } from 'zod';

export const createExampleSchema = z.object({
	title: z.string().min(1).max(200).trim(),
	description: z.string().max(2000).trim().optional(),
});

export type CreateExampleInput = z.infer<typeof createExampleSchema>;
