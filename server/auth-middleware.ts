import type { Request, Response, NextFunction } from "express";
import type { User } from "@shared/schema";

// Extender el tipo Request para incluir user y session
declare module 'express-serve-static-core' {
  interface Request {
    user?: Omit<User, 'password'>;
  }
}

declare module 'express-session' {
  interface SessionData {
    userId?: string;
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session?.userId || !req.user) {
    return res.status(401).json({ error: "No autenticado" });
  }
  next();
}

export function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: "No autenticado" });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: "No autorizado" });
    }
    
    next();
  };
}

// Middleware para validar que el usuario solo acceda a sus propios datos
export function requireOwnership(userIdParam: string = 'userId') {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: "No autenticado" });
    }
    
    const requestedUserId = req.params[userIdParam];
    
    // Admin y supervisor pueden acceder a cualquier dato
    if (req.user.role === 'admin' || req.user.role === 'supervisor') {
      return next();
    }
    
    // Usuarios normales solo pueden acceder a sus propios datos
    if (req.user.id !== requestedUserId) {
      return res.status(403).json({ error: "No autorizado para acceder a estos datos" });
    }
    
    next();
  };
}
