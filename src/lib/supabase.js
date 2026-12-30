import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY).');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

const NAME_RE = /^[\p{L}\s.'-]+$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_RE = /^[+\d\s()-]+$/;
export const MAX_NAME_LENGTH = 100;
export const MAX_MESSAGE_LENGTH = 1000;

/**
 * Validates contact form fields and returns a map of field errors, or null if valid.
 */
export function validateContactFields({ fullName, email, phone, message }) {
  const name = String(fullName || '').trim();
  const mail = String(email || '').trim();
  const tel = String(phone || '').trim();
  const msg = String(message || '').trim();
  const errors = {};

  if (name.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (name.length > MAX_NAME_LENGTH) {
    errors.fullName = `Full name must be ${MAX_NAME_LENGTH} characters or fewer.`;
  } else if (!NAME_RE.test(name)) {
    errors.fullName = 'Please enter a valid name (letters only, no special symbols).';
  }

  if (!mail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(mail)) {
    errors.email = 'Please enter a valid email address (e.g. you@example.com).';
  }

  if (tel) {
    const digits = tel.replace(/\D/g, '');
    if (!PHONE_CHARS_RE.test(tel) || digits.length < 7 || digits.length > 15) {
      errors.phone = 'Please enter a valid phone number (7–15 digits).';
    }
  }

  if (msg.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  } else if (msg.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

/**
 * Validates signup form fields and returns a map of field errors, or null if valid.
 */
export function validateSignupFields({ fullName, email, password }) {
  const name = String(fullName || '').trim();
  const mail = String(email || '').trim();
  const pass = String(password || '');
  const errors = {};

  if (name.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (name.length > MAX_NAME_LENGTH) {
    errors.fullName = `Full name must be ${MAX_NAME_LENGTH} characters or fewer.`;
  } else if (!NAME_RE.test(name)) {
    errors.fullName = 'Please enter a valid name (letters only, no special symbols).';
  }

  if (!mail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(mail)) {
    errors.email = 'Please enter a valid email address (e.g. you@example.com).';
  }

  if (pass.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

/**
 * Validates admin login fields and returns a map of field errors, or null if valid.
 */
export function validateLoginFields({ email, password }) {
  const mail = String(email || '').trim();
  const pass = String(password || '');
  const errors = {};

  if (!mail) {
    errors.email = 'Please enter your admin email.';
  } else if (!EMAIL_RE.test(mail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!pass) {
    errors.password = 'Please enter your password.';
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

/**
 * Checks whether a Supabase auth user has admin access via Supabase app_metadata.
 */
export function isAdminUser(user) {
  return user?.app_metadata?.role === 'admin';
}

/**
 * Inserts a contact form submission into the public.contacts table.
 */
export async function submitContact({ fullName, email, phone, message }) {
  const fieldErrors = validateContactFields({ fullName, email, phone, message });
  if (fieldErrors) {
    const firstError = Object.values(fieldErrors)[0];
    throw new Error(firstError);
  }

  const { error } = await supabase.from('contacts').insert({
    full_name: fullName.trim(),
    email: email.trim(),
    phone: phone ? phone.trim() : null,
    message: message.trim(),
  });

  if (error) {
    throw error;
  }
}

/**
 * Inserts a homepage feasibility lead into public.feasibility_leads.
 */
export async function submitFeasibilityLead({ fullName, email, address }) {
  const name = String(fullName || '').trim();
  const mail = String(email || '').trim();
  const addr = String(address || '').trim();

  if (name.length < 2) {
    throw new Error('Please enter your full name (at least 2 characters).');
  }
  if (!EMAIL_RE.test(mail)) {
    throw new Error('Please enter a valid email address (e.g. you@example.com).');
  }

  const { error } = await supabase.from('feasibility_leads').insert({
    full_name: name,
    email: mail,
    address: addr,
  });

  if (error) {
    throw error;
  }
}
