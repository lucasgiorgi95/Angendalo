import { NextResponse } from 'next/server';
import supabaseAdmin from '@/lib/supabaseAdmin';

export async function POST(req: Request) {
  const body = await req.json();
  const { user_id, name, description, status } = body;

  if (!user_id || !name) {
    return NextResponse.json({ error: 'user_id y name son obligatorios' }, { status: 400 });
  }

  try {
    const { error } = await supabaseAdmin.from('stores').insert([
      {
        user_id,
        name,
        description,
        status,
        created_at: new Date().toISOString(),
      },
    ]);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
