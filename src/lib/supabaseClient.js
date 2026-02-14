
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY environment variables.');
}

// Make client creation conditional/safe
let clientFn = null;

if (supabaseUrl && supabaseAnonKey) {
    try {
        clientFn = createClient(supabaseUrl, supabaseAnonKey);
    } catch (error) {
        console.warn('Failed to initialize Supabase client:', error);
    }
} else {
    // Return a proxy that logs warnings for method calls if configured incorrectly
    console.warn('Supabase not configured. Auth and Database features will be disabled.');
}

export const supabase = clientFn;
