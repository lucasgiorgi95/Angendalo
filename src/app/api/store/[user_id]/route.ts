import supabaseAdmin from '@/lib/supabaseAdmin';
import { NextRequest } from 'next/server'; // Ensure you import NextRequest if not already

export async function GET(
  req: NextRequest,
  context: { params?: { user_id?: string } } = {}
) {
  const { params } = context; // Destructure `params` from `context`
  const user_id = params?.user_id || req.nextUrl.searchParams.get('user_id');

  if (!user_id) {
    return new Response(JSON.stringify({ error: 'User ID faltante' }), { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from('stores')
    .select('*')
    .eq('user_id', user_id)
    .single();

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}