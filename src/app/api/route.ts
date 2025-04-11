import { NextResponse } from 'next/server';
import supabaseAdmin from '@/lib/supabaseAdmin';

export async function POST(req: Request) {
  const body = await req.json();
  const { fullName, email, password, phone, note, status } = body;

  try {
    // 1. Crear usuario en Supabase Auth
    const { data: user, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });

    if (error || !user?.user?.id) throw error;

    const userId = user.user.id;

    // 2. Insertar en tabla 'clients'
    const { error: insertClientError } = await supabaseAdmin
      .from('clients')
      .insert([
        {
          user_id: userId,
          full_name: fullName,
          phone,
          note,
          status,
          created_at: new Date().toISOString(),
        },
      ])
      .select(); // <- fuerza a esperar el resultado de forma más segura

    if (insertClientError) throw insertClientError;

    // 3. Crear tienda automáticamente
    const defaultStoreName = `${fullName.split(' ')[0]}'s Store`;
    const defaultLogoUrl = '/default-logo.png';
    const defaultBannerUrl = '/default-banner.jpg';

    const { error: storeError } = await supabaseAdmin.from('stores').insert([
      {
        user_id: userId,
        name: defaultStoreName,
        description: `Bienvenido a la tienda de ${fullName}`,
        status: 'active',
        logo_url: defaultLogoUrl,
        banner_url: defaultBannerUrl,
        created_at: new Date().toISOString(),
      },
    ]);

    if (storeError) throw storeError;

    return NextResponse.json({ success: true, user_id: userId });
  } catch (error: any) {
    console.error('Error al crear cliente y tienda:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
