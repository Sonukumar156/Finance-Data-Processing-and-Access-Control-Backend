import { z } from 'zod';

export const transactionSchema = z.object({
  amount: z.number().positive(),
  type: z.enum(['INCOME', 'EXPENSE']),
  category: z.string().min(1),
  notes: z.string().optional(),
  date: z.string().optional().transform((val) => val ? new Date(val) : new Date()),
});

export const userRegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().optional(),
  role: z.enum(['ADMIN', 'ANALYST', 'VIEWER']).default('VIEWER'),
});

export const userLoginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});
