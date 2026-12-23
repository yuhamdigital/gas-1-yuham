/**
 * Netlify Function template: POST /api/diagnostico
 *
 * Guarda los resultados del formulario de Diagnóstico $47 en la tabla
 * `diagnosticos` de Supabase y devuelve `{ id }` para enlazar con Hotmart
 * (`?checkout_referer=<ID>`) y el flujo de entrega (GAS 4).
 *
 * Variables de entorno requeridas en Netlify (Site configuration -> Environment variables):
 * - SUPABASE_URL
 * - SUPABASE_SERVICE_ROLE_KEY  (NUNCA exponer en frontend / VITE_*)
 *
 * Tabla sugerida en Supabase (SQL):
 * create table if not exists diagnosticos (
 *   id text primary key,
 *   business_name text not null,
 *   industry text not null,
 *   city text,
 *   years_active text,
 *   channels text,
 *   sells_on_whatsapp text,
 *   monthly_budget text,
 *   pain_key text,
 *   goal_six_months text,
 *   offer text,
 *   contact_email text,
 *   contact_whatsapp text,
 *   payload jsonb not null,
 *   paid boolean default false,
 *   created_at timestamptz default now()
 * );
 */

interface NetlifyEvent {
  httpMethod: string;
  body: string | null;
}

export async function handler(event: NetlifyEvent) {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  try {
    const body = JSON.parse(event.body || '{}') as Record<string, unknown>;
    const rawId = typeof body.diagnosisId === 'string' && body.diagnosisId.trim()
      ? body.diagnosisId.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80)
      : `diag_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

    if (!supabaseUrl || !serviceKey) {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          id: rawId,
          persisted: false,
          note: 'SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY no configuradas todavía en Netlify.',
        }),
      };
    }

    const row = {
      id: rawId,
      business_name: String(body.businessName || '').slice(0, 120),
      industry: String(body.industry || '').slice(0, 80),
      city: body.city ? String(body.city).slice(0, 100) : null,
      years_active: body.yearsActive ? String(body.yearsActive).slice(0, 40) : null,
      channels: body.channels ? String(body.channels).slice(0, 200) : null,
      sells_on_whatsapp: body.sellsOnWhatsApp ? String(body.sellsOnWhatsApp).slice(0, 40) : null,
      monthly_budget: body.monthlyBudget ? String(body.monthlyBudget).slice(0, 40) : null,
      pain_key: body.painKey ? String(body.painKey).slice(0, 40) : null,
      goal_six_months: body.goalSixMonths ? String(body.goalSixMonths).slice(0, 400) : null,
      offer: body.offer ? String(body.offer).slice(0, 240) : null,
      contact_email: body.contactEmail ? String(body.contactEmail).slice(0, 254) : null,
      contact_whatsapp: body.contactWhatsApp ? String(body.contactWhatsApp).slice(0, 40) : null,
      payload: body,
      paid: false,
    };

    const res = await fetch(`${supabaseUrl.replace(/\/+$/, '')}/rest/v1/diagnosticos`, {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify(row),
    });

    if (!res.ok) {
      const errText = await res.text();
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({ id: rawId, persisted: false, error: errText.slice(0, 240) }),
      };
    }

    return {
      statusCode: 201,
      headers,
      body: JSON.stringify({ id: rawId, persisted: true }),
    };
  } catch {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: 'Payload JSON inválido' }),
    };
  }
}
