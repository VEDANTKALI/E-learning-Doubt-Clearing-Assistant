import { z } from 'zod';
import { insertDoubtSchema, doubts } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  doubts: {
    list: {
      method: 'GET' as const,
      path: '/api/doubts' as const,
      responses: {
        200: z.array(z.custom<typeof doubts.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/doubts/:id' as const,
      responses: {
        200: z.custom<typeof doubts.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/doubts' as const,
      input: insertDoubtSchema,
      responses: {
        201: z.custom<typeof doubts.$inferSelect>(),
        400: errorSchemas.validation,
      },
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type DoubtInput = z.infer<typeof api.doubts.create.input>;
export type DoubtResponse = z.infer<typeof api.doubts.get.responses[200]>;
