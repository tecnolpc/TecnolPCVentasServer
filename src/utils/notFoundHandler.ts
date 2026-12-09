import type { Request, Response, NextFunction } from 'express';
import { sendError } from '@/utils';

export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
    return sendError(res, 404, 'Ruta no encontrada');
};