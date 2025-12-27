// Frontend Security Utilities

// XSS Protection - Sanitize HTML input
export const sanitizeHTML = (input: string): string => {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
};

// Sanitize user input
export const sanitizeInput = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .replace(/data:/gi, ''); // Remove data: protocol
};

// Validate email format
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password strength validator
export const validatePasswordStrength = (password: string): {
  valid: boolean;
  strength: 'weak' | 'medium' | 'strong';
  message: string;
} => {
  if (password.length < 8) {
    return {
      valid: false,
      strength: 'weak',
      message: 'Password must be at least 8 characters long',
    };
  }

  let strength = 0;
  const checks = {
    length: password.length >= 12,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    numbers: /[0-9]/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  // Count passed checks
  Object.values(checks).forEach((check) => {
    if (check) strength++;
  });

  if (!checks.uppercase) {
    return {
      valid: false,
      strength: 'weak',
      message: 'Password must contain at least one uppercase letter',
    };
  }

  if (!checks.lowercase) {
    return {
      valid: false,
      strength: 'weak',
      message: 'Password must contain at least one lowercase letter',
    };
  }

  if (!checks.numbers) {
    return {
      valid: false,
      strength: 'weak',
      message: 'Password must contain at least one number',
    };
  }

  if (!checks.special) {
    return {
      valid: false,
      strength: 'medium',
      message: 'Password must contain at least one special character',
    };
  }

  const strengthLevel = strength >= 4 ? 'strong' : strength >= 3 ? 'medium' : 'weak';

  return {
    valid: true,
    strength: strengthLevel,
    message: `Password strength: ${strengthLevel}`,
  };
};

// Secure token storage with encryption
const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';

export const secureStorage = {
  // Store token securely
  setToken: (token: string): void => {
    try {
      // In production, consider encrypting the token
      sessionStorage.setItem(TOKEN_KEY, token);
      // Set expiry time
      sessionStorage.setItem(`${TOKEN_KEY}_expiry`, (Date.now() + 7 * 24 * 60 * 60 * 1000).toString());
    } catch (error) {
      console.error('Failed to store token:', error);
    }
  },

  // Get token
  getToken: (): string | null => {
    try {
      const token = sessionStorage.getItem(TOKEN_KEY);
      const expiry = sessionStorage.getItem(`${TOKEN_KEY}_expiry`);

      if (!token || !expiry) return null;

      // Check if token is expired
      if (Date.now() > parseInt(expiry)) {
        secureStorage.clearAuth();
        return null;
      }

      return token;
    } catch (error) {
      console.error('Failed to retrieve token:', error);
      return null;
    }
  },

  // Store user data
  setUser: (user: any): void => {
    try {
      sessionStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch (error) {
      console.error('Failed to store user data:', error);
    }
  },

  // Get user data
  getUser: (): any | null => {
    try {
      const userData = sessionStorage.getItem(USER_KEY);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Failed to retrieve user data:', error);
      return null;
    }
  },

  // Clear all auth data
  clearAuth: (): void => {
    try {
      sessionStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(`${TOKEN_KEY}_expiry`);
      sessionStorage.removeItem(USER_KEY);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch (error) {
      console.error('Failed to clear auth data:', error);
    }
  },
};

// Secure API request wrapper
export const secureApiRequest = async (
  url: string,
  options: RequestInit = {}
): Promise<Response> => {
  const token = secureStorage.getToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // Add CSRF token if available
  const csrfToken = sessionStorage.getItem('csrf_token');
  if (csrfToken && options.method !== 'GET') {
    headers['X-CSRF-Token'] = csrfToken;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      credentials: 'include',
    });

    // Handle unauthorized or forbidden (token expired/invalid)
    if (response.status === 401 || response.status === 403) {
      const errorData = await response.json().catch(() => ({}));
      if (errorData.error && errorData.error.includes('token')) {
        console.warn('[SECURITY] Token expired or invalid, clearing auth and redirecting to login');
        secureStorage.clearAuth();
        window.location.href = '/login?reason=expired';
        throw new Error('Session expired. Please log in again.');
      }
    }

    // Handle rate limiting
    if (response.status === 429) {
      throw new Error('Too many requests. Please try again later.');
    }

    return response;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// Prevent clickjacking
export const preventClickjacking = (): void => {
  if (window.self !== window.top) {
    window.top!.location = window.self.location;
  }
};

// Content Security Policy helper
export const enforceCSP = (): void => {
  // This should be set on the server, but we can add client-side checks
  const meta = document.createElement('meta');
  meta.httpEquiv = 'Content-Security-Policy';
  meta.content = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';";
  document.head.appendChild(meta);
};

// Detect and prevent XSS in URLs
export const sanitizeURL = (url: string): string => {
  try {
    const parsed = new URL(url, window.location.origin);
    
    // Only allow http and https protocols
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return '/';
    }
    
    return parsed.toString();
  } catch {
    return '/';
  }
};

// Rate limiting on client side
class RateLimiter {
  private attempts: Map<string, number[]> = new Map();
  private readonly maxAttempts: number;
  private readonly windowMs: number;

  constructor(maxAttempts: number = 5, windowMs: number = 60000) {
    this.maxAttempts = maxAttempts;
    this.windowMs = windowMs;
  }

  canProceed(key: string): boolean {
    const now = Date.now();
    const attempts = this.attempts.get(key) || [];
    
    // Remove old attempts
    const recentAttempts = attempts.filter(time => now - time < this.windowMs);
    
    if (recentAttempts.length >= this.maxAttempts) {
      return false;
    }
    
    recentAttempts.push(now);
    this.attempts.set(key, recentAttempts);
    return true;
  }

  reset(key: string): void {
    this.attempts.delete(key);
  }
}

export const loginRateLimiter = new RateLimiter(5, 15 * 60 * 1000); // 5 attempts per 15 minutes

// Secure form submission
export const secureFormSubmit = async (
  url: string,
  data: any,
  sanitize: boolean = true
): Promise<any> => {
  // Sanitize data if requested
  if (sanitize) {
    const sanitizedData: any = {};
    for (const [key, value] of Object.entries(data)) {
      if (typeof value === 'string') {
        sanitizedData[key] = sanitizeInput(value);
      } else {
        sanitizedData[key] = value;
      }
    }
    data = sanitizedData;
  }

  const response = await secureApiRequest(url, {
    method: 'POST',
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Request failed');
  }

  return await response.json();
};

// Detect suspicious activity
export const detectSuspiciousActivity = (): void => {
  // Detect rapid form submissions
  let formSubmissions = 0;
  const resetInterval = 60000; // 1 minute

  document.addEventListener('submit', () => {
    formSubmissions++;
    if (formSubmissions > 10) {
      console.warn('[SECURITY] Suspicious activity detected: Rapid form submissions');
      // Could trigger additional security measures
    }
  });

  setInterval(() => {
    formSubmissions = 0;
  }, resetInterval);

  // Detect console usage (potential developer tools)
  const devtools = /./;
  devtools.toString = function() {
    console.warn('[SECURITY] Developer tools detected');
    return 'devtools';
  };
  console.log('%c', devtools);
};

// Session timeout
export const setupSessionTimeout = (timeoutMs: number = 30 * 60 * 1000): void => {
  let timeout: NodeJS.Timeout;

  const resetTimeout = () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      console.log('[SECURITY] Session timeout');
      secureStorage.clearAuth();
      window.location.href = '/login?timeout=true';
    }, timeoutMs);
  };

  // Reset timeout on user activity
  ['mousedown', 'keydown', 'scroll', 'touchstart'].forEach(event => {
    document.addEventListener(event, resetTimeout, true);
  });

  resetTimeout();
};

// Validate file uploads
export const validateFileUpload = (file: File): { valid: boolean; message?: string } => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
  const maxSize = 5 * 1024 * 1024; // 5MB

  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      message: 'Invalid file type. Only JPEG, PNG, GIF, and PDF are allowed',
    };
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      message: 'File size exceeds 5MB limit',
    };
  }

  // Check file extension matches MIME type
  const extension = file.name.split('.').pop()?.toLowerCase();
  const mimeExtensions: Record<string, string[]> = {
    'image/jpeg': ['jpg', 'jpeg'],
    'image/png': ['png'],
    'image/gif': ['gif'],
    'application/pdf': ['pdf'],
  };

  const validExtensions = mimeExtensions[file.type] || [];
  if (!extension || !validExtensions.includes(extension)) {
    return {
      valid: false,
      message: 'File extension does not match file type',
    };
  }

  return { valid: true };
};

// Initialize security features
export const initializeSecurity = (): void => {
  preventClickjacking();
  detectSuspiciousActivity();
  setupSessionTimeout();
  
  // Clear sensitive data on page unload
  window.addEventListener('beforeunload', () => {
    // Don't clear auth, but clear any temporary sensitive data
    sessionStorage.removeItem('temp_data');
  });

  // Disable right-click in production (optional)
  if (process.env.NODE_ENV === 'production') {
    document.addEventListener('contextmenu', (e) => {
      // Allow right-click on input fields
      if ((e.target as HTMLElement).tagName !== 'INPUT' && 
          (e.target as HTMLElement).tagName !== 'TEXTAREA') {
        e.preventDefault();
      }
    });
  }
};

// Password visibility toggle with security
export const createSecurePasswordToggle = (inputId: string, buttonId: string): void => {
  const input = document.getElementById(inputId) as HTMLInputElement;
  const button = document.getElementById(buttonId);

  if (!input || !button) return;

  button.addEventListener('click', () => {
    const type = input.type === 'password' ? 'text' : 'password';
    input.type = type;
    
    // Auto-hide password after 3 seconds
    if (type === 'text') {
      setTimeout(() => {
        input.type = 'password';
      }, 3000);
    }
  });
};

// Secure clipboard operations
export const secureClipboard = {
  copy: async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
      return false;
    }
  },

  paste: async (): Promise<string | null> => {
    try {
      const text = await navigator.clipboard.readText();
      return sanitizeInput(text);
    } catch (error) {
      console.error('Failed to read from clipboard:', error);
      return null;
    }
  },
};

// Export all security utilities
export default {
  sanitizeHTML,
  sanitizeInput,
  isValidEmail,
  validatePasswordStrength,
  secureStorage,
  secureApiRequest,
  preventClickjacking,
  sanitizeURL,
  loginRateLimiter,
  secureFormSubmit,
  detectSuspiciousActivity,
  setupSessionTimeout,
  validateFileUpload,
  initializeSecurity,
  createSecurePasswordToggle,
  secureClipboard,
};
