import { Request, Response, NextFunction } from 'express';
import { ZodType } from 'zod';

import { fromZod } from './from-zod';

export function validateBody<T>(schema: ZodType<T>) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = fromZod(schema).validate(req.body);
      next();
    } catch (err) {
      next(err);
    }
  };
}
