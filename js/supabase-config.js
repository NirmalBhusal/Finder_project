// Supabase Configuration with Enhanced Security
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

// Environment variables (you'll set these in your deployment)
const SUPABASE_URL = 'https://jtubmyxkafuslqrtkxcb.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp0dWJteXhrYWZ1c2xxcnRreGNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1MDYwODIsImV4cCI6MjA3NjA4MjA4Mn0.QuwPl7zliU_Kzi6V0OT6uBieWYT0QHDYzBShNWk8uys';

// Initialize Supabase with security options
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    flowType: 'pkce'
  },
  global: {
    headers: {
      'X-Client-Info': 'staynex-publisher'
    }
  }
});

// Security middleware
export const security = {
  // Rate limiting
  rateLimit: new Map(),
  
  checkRateLimit: (userId, action, limit = 10, windowMs = 60000) => {
    const key = `${userId}_${action}`;
    const now = Date.now();
    const windowStart = now - windowMs;
    
    if (!security.rateLimit.has(key)) {
      security.rateLimit.set(key, []);
    }
    
    const requests = security.rateLimit.get(key).filter(time => time > windowStart);
    security.rateLimit.set(key, requests);
    
    if (requests.length >= limit) {
      throw new Error(`Rate limit exceeded for ${action}. Please try again later.`);
    }
    
    requests.push(now);
    return true;
  },
  
  // Input validation
  validateInput: (data, schema) => {
    const errors = [];
    
    for (const [field, rules] of Object.entries(schema)) {
      const value = data[field];
      
      if (rules.required && (!value || value.toString().trim() === '')) {
        errors.push(`${field} is required`);
        continue;
      }
      
      if (value) {
        if (rules.minLength && value.length < rules.minLength) {
          errors.push(`${field} must be at least ${rules.minLength} characters`);
        }
        
        if (rules.maxLength && value.length > rules.maxLength) {
          errors.push(`${field} must be less than ${rules.maxLength} characters`);
        }
        
        if (rules.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          errors.push(`${field} must be a valid email address`);
        }
        
        if (rules.type === 'phone' && !/^(98|97|96)\d{8}$/.test(value.replace(/\D/g, ''))) {
          errors.push(`${field} must be a valid Nepali phone number`);
        }
        
        if (rules.type === 'number' && (isNaN(value) || value < rules.min || value > rules.max)) {
          errors.push(`${field} must be between ${rules.min} and ${rules.max}`);
        }
      }
    }
    
    return errors;
  },
  
  // Sanitize data
  sanitize: (data) => {
    const sanitized = {};
    for (const [key, value] of Object.entries(data)) {
      if (typeof value === 'string') {
        sanitized[key] = value.trim().replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
      } else {
        sanitized[key] = value;
      }
    }
    return sanitized;
  }
};

// Error handler
export const handleError = (error, userFriendly = true) => {
  console.error('Supabase Error:', error);
  
  if (!userFriendly) {
    return error.message;
  }
  
  // User-friendly error messages
  const errorMap = {
    'JWTExpired': 'Your session has expired. Please log in again.',
    'rate limit': 'Please wait a moment before trying again.',
    'validation': 'Please check your input and try again.',
    'network': 'Network error. Please check your connection.',
    'default': 'An unexpected error occurred. Please try again.'
  };
  
  const errorMessage = error.message.toLowerCase();
  for (const [key, message] of Object.entries(errorMap)) {
    if (errorMessage.includes(key)) {
      return message;
    }
  }
  
  return errorMap.default;
};