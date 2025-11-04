import { Request, Response, NextFunction } from 'express';
import { ZodType } from 'zod';

import { fromZod } from './from-zod';

export function validateParams<T>(schema: ZodType<T>) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = fromZod(schema).validate(req.params);
      (req.params as unknown) = parsed;
      next();
    } catch (err) {
      next(err);
    }
  };
}
