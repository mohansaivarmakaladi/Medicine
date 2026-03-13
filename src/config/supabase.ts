import 'react-native-url-polyfill/auto'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://vzmhzurkoeebpfqhunqm.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ6bWh6dXJrb2VlYnBmcWh1bnFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMwNjI3NDksImV4cCI6MjA4ODYzODc0OX0.GCKqJQPDv4aW9fpsjLZYBuw3dOvaBhN1kjjg2H_vtN4"

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
)