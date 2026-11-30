import { createClient } from "@supabase/supabase-js";

// Create a single supabase client for interacting with your database
/* the main difference between using the NEXT_PUBLIC and normal variable is that when we use the NEXT_PUBLIC variable will be public but if we don't use that then the variable will stay in the server  */
// const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY;
// const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
// if (!supabaseUrl || !supabaseKey) {
//   throw new Error("Missing Supabase environment variables!");
// }

// console.log("Supabase URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);
// console.log("Supabase KEY exists:", !!process.env.NEXT_PUBLIC_SUPABASE_KEY);
const supabaseKey = process.env.SUPABASE_KEY;
const supabaseUrl = process.env.SUPABASE_URL;

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
