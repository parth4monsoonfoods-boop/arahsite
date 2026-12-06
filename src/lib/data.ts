export interface ContactPayload {
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
}

export const supabaseConfigured =
  !!import.meta.env.VITE_SUPABASE_URL && !!import.meta.env.VITE_SUPABASE_ANON_KEY;

async function getClient() {
  if (!supabaseConfigured) {
    throw new Error('not-configured');
  }
  const { createClient } = await import('@supabase/supabase-js');
  return createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY
  );
}

export async function submitContact(payload: ContactPayload): Promise<void> {
  const supabase = await getClient();
  const { error } = await supabase.from('leads').insert(payload);
  if (error) throw new Error(error.message);
}

export async function subscribe(email: string): Promise<void> {
  const supabase = await getClient();
  const { error } = await supabase.from('subscribers').insert({ email });
  if (error && error.code !== '23505') throw new Error(error.message);
}
