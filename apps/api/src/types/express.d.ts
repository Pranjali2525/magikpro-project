import { Request } from 'express';

declare global {
  namespace Express {
    interface Request {
      brand?: {
        id: string;
        slug: string;
        name: string;
      };
      
    }
  }
}