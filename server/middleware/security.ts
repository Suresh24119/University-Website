import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import { body, validationResult } from 'express-validator';

// Rate limiting for authentication endpoints
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per window
  message: 'Too many login attempts, please try again after 15 minutes',
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: false,
});

// Rate limiting for API endpoints
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window
  message: 'Too many requests, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

// Strict rate limiting for sensitive operations
export const strictLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // 10 requests per hour
  message: 'Too many attempts, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

// Security headers middleware
export const securityHeaders = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"], // Allow Vite dev scripts
      imgSrc: ["'self'", 'data:', 'https:'],
      connectSrc: ["'self'", 'ws:', 'wss:'], // Allow WebSocket for HMR
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },
  noSniff: true,
  xssFilter: true,
  hidePoweredBy: true,
  frameguard: { action: 'deny' },
});

// MongoDB injection prevention
export const sanitizeData = mongoSanitize({
  replaceWith: '_',
  onSanitize: ({ req, key }) => {
    console.warn(`Sanitized potentially malicious data in ${key}`);
  },
});

// Input validation middleware
export const validateInput = (validations: any[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false,
        errors: errors.array() 
      });
    }
    next();
  };
};

// CSRF token validation
export const csrfProtection = (req: Request, res: Response, next: NextFunction) => {
  // Skip CSRF for GET requests
  if (req.method === 'GET') {
    return next();
  }

  const token = req.headers['x-csrf-token'] as string;
  // Note: Session-based CSRF requires express-session setup
  // For now, we'll skip session check
  
  // In production, implement proper CSRF token validation
  // const sessionToken = (req as any).session?.csrfToken;
  // if (!token || token !== sessionToken) {
  //   return res.status(403).json({ error: 'Invalid CSRF token' });
  // }

  next();
};

// IP whitelist middleware (for admin routes)
export const ipWhitelist = (allowedIPs: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const clientIP = req.ip || req.connection.remoteAddress;
    
    if (!clientIP || !allowedIPs.includes(clientIP)) {
      console.warn(`Blocked access from IP: ${clientIP}`);
      return res.status(403).json({ error: 'Access denied from your IP address' });
    }
    
    next();
  };
};

// Request logging for security audit
export const securityLogger = (req: Request, res: Response, next: NextFunction) => {
  const logData = {
    timestamp: new Date().toISOString(),
    method: req.method,
    path: req.path,
    ip: req.ip,
    userAgent: req.get('user-agent'),
    userId: (req as any).user?.id || 'anonymous',
  };

  // Log sensitive operations
  if (req.path.includes('/admin') || req.method === 'DELETE') {
    console.log('[SECURITY AUDIT]', JSON.stringify(logData));
  }

  next();
};

// Password strength validator
export const validatePasswordStrength = (password: string): { valid: boolean; message?: string } => {
  if (password.length < 8) {
    return { valid: false, message: 'Password must be at least 8 characters long' };
  }
  
  if (!/[A-Z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one uppercase letter' };
  }
  
  if (!/[a-z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one lowercase letter' };
  }
  
  if (!/[0-9]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one number' };
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one special character' };
  }

  return { valid: true };
};

// Sanitize user input
export const sanitizeInput = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, ''); // Remove event handlers
};

// File upload validation
export const validateFileUpload = (file: any): { valid: boolean; message?: string } => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
  const maxSize = 5 * 1024 * 1024; // 5MB

  if (!allowedTypes.includes(file.mimetype)) {
    return { valid: false, message: 'Invalid file type. Only JPEG, PNG, GIF, and PDF are allowed' };
  }

  if (file.size > maxSize) {
    return { valid: false, message: 'File size exceeds 5MB limit' };
  }

  return { valid: true };
};

// Prevent parameter pollution
export const preventParameterPollution = (req: Request, res: Response, next: NextFunction) => {
  // Convert array parameters to single values
  for (const key in req.query) {
    if (Array.isArray(req.query[key])) {
      req.query[key] = (req.query[key] as string[])[0];
    }
  }
  next();
};

// Session security
export const sessionSecurity = {
  secret: process.env.SESSION_SECRET || 'change-this-secret-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production', // HTTPS only in production
    sameSite: 'strict' as const,
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
  },
};

// Account lockout after failed attempts
const loginAttempts = new Map<string, { count: number; lockUntil?: Date }>();

export const checkAccountLockout = (email: string): { locked: boolean; message?: string } => {
  const attempts = loginAttempts.get(email);
  
  if (!attempts) {
    return { locked: false };
  }

  if (attempts.lockUntil && attempts.lockUntil > new Date()) {
    const minutesLeft = Math.ceil((attempts.lockUntil.getTime() - Date.now()) / 60000);
    return { 
      locked: true, 
      message: `Account locked. Try again in ${minutesLeft} minutes` 
    };
  }

  return { locked: false };
};

export const recordLoginAttempt = (email: string, success: boolean) => {
  if (success) {
    loginAttempts.delete(email);
    return;
  }

  const attempts = loginAttempts.get(email) || { count: 0 };
  attempts.count += 1;

  if (attempts.count >= 5) {
    attempts.lockUntil = new Date(Date.now() + 30 * 60 * 1000); // Lock for 30 minutes
    console.warn(`Account locked for ${email} due to multiple failed login attempts`);
  }

  loginAttempts.set(email, attempts);
};

// Clean up old lockouts every hour
setInterval(() => {
  const now = new Date();
  for (const [email, attempts] of loginAttempts.entries()) {
    if (attempts.lockUntil && attempts.lockUntil < now) {
      loginAttempts.delete(email);
    }
  }
}, 60 * 60 * 1000);
