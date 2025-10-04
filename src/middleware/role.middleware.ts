import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';

export const requireInstructor = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json({
      status: 'error',
      message: 'Please login to access this resource'
    });
  }

  if (req.user.role !== 'instructor' && req.user.role !== 'admin') {
    return res.status(403).json({
      status: 'error',
      message: 'Instructor access required'
    });
  }

  next();
};

export const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json({
      status: 'error',
      message: 'Please login to access this resource'
    });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({
      status: 'error',
      message: 'Admin access required'
    });
  }

  next();
};

export const requireStudent = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json({
      status: 'error',
      message: 'Please login to access this resource'
    });
  }

  if (req.user.role !== 'student') {
    return res.status(403).json({
      status: 'error',
      message: 'Student access required'
    });
  }

  next();
};