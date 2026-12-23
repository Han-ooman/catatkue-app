// worker/index.js — Cloudflare Worker untuk CatatKue API
// TANPA @supabase/supabase-js — pakai fetch ke REST API Supabase
// Paste ke Cloudflare Workers Dashboard → Edit Code

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Prefer',
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
  });
}

function errorResponse(message, status = 500) {
  return jsonResponse({ error: message }, status);
}

export default {
  async fetch(request, env, ctx) {
    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);
    const path = url.pathname.replace('/api', ''); // strip prefix /api
    const method = request.method;

    // Base URL & headers untuk Supabase REST API
    const BASE = `${env.SUPABASE_URL}/rest/v1`;
    const HEADERS = {
      'apikey': env.SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${env.SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation',
    };

    try {
      let supaUrl, res, data;

      // ==========================================
      // PRODUK
      // ==========================================
      if (path === '/produk' && method === 'GET') {
        supaUrl = `${BASE}/produk?order=created_at.desc`;
        res = await fetch(supaUrl, { headers: HEADERS });
        data = await res.json();
        if (!res.ok) return errorResponse(data.message || "Transaksi ditolak", 400);
        return jsonResponse(data);

      } else if (path === '/produk' && method === 'POST') {
        const body = await request.json();
        supaUrl = `${BASE}/produk`;
        res = await fetch(supaUrl, {
          method: 'POST',
          headers: HEADERS,
          body: JSON.stringify(body)
        });
        data = await res.json();
        if (!res.ok) return errorResponse(data.message || "Transaksi ditolak", 400);
        return jsonResponse(data[0], res.ok ? 201 : 400);

      } else if (path.startsWith('/produk/') && method === 'PATCH') {
        const id = path.split('/')[2];
        const body = await request.json();
        supaUrl = `${BASE}/produk?id=eq.${id}`;
        res = await fetch(supaUrl, {
          method: 'PATCH',
          headers: HEADERS,
          body: JSON.stringify(body)
        });
        data = await res.json();
        if (!res.ok) return errorResponse(data.message || "Transaksi ditolak", 400);
        return jsonResponse(data[0]);

      } else if (path.startsWith('/produk/') && method === 'DELETE') {
        const id = path.split('/')[2];
        supaUrl = `${BASE}/produk?id=eq.${id}`;
        res = await fetch(supaUrl, { method: 'DELETE', headers: HEADERS });
        if (!res.ok) return errorResponse("Tidak dapat dihapus. Periksa stok dan transaksi terkait.", 400);
        return jsonResponse({ success: true });

      // ==========================================
      // MODAL (Pengeluaran)
      // ==========================================
      } else if (path === '/modal' && method === 'GET') {
        supaUrl = `${BASE}/modal?order=tanggal.desc`;
        res = await fetch(supaUrl, { headers: HEADERS });
        data = await res.json();
        if (!res.ok) return errorResponse(data.message || "Transaksi ditolak", 400);
        return jsonResponse(data);

      } else if (path === '/modal' && method === 'POST') {
        const body = await request.json();
        supaUrl = `${BASE}/modal`;
        res = await fetch(supaUrl, {
          method: 'POST',
          headers: HEADERS,
          body: JSON.stringify(body)
        });
        data = await res.json();
        if (!res.ok) return errorResponse(data.message || "Transaksi ditolak", 400);
        return jsonResponse(data[0], res.ok ? 201 : 400);

      } else if (path.startsWith('/modal/') && method === 'DELETE') {
        const id = path.split('/')[2];
        supaUrl = `${BASE}/modal?id=eq.${id}`;
        res = await fetch(supaUrl, { method: 'DELETE', headers: HEADERS });
        if (!res.ok) return errorResponse("Tidak dapat dihapus. Periksa stok dan transaksi terkait.", 400);
        return jsonResponse({ success: true });

      // ==========================================
      // KONSINYASI (Titip Jual)
      // ==========================================
      } else if (path === '/konsinyasi' && method === 'GET') {
        supaUrl = `${BASE}/konsinyasi?order=tanggal.desc`;
        res = await fetch(supaUrl, { headers: HEADERS });
        data = await res.json();
        if (!res.ok) return errorResponse(data.message || "Transaksi ditolak", 400);
        return jsonResponse(data);

      } else if (path === '/konsinyasi' && method === 'POST') {
        const body = await request.json();
        supaUrl = `${BASE}/konsinyasi`;
        res = await fetch(supaUrl, {
          method: 'POST',
          headers: HEADERS,
          body: JSON.stringify(body)
        });
        data = await res.json();
        if (!res.ok) return errorResponse(data.message || "Transaksi ditolak", 400);
        return jsonResponse(data[0], res.ok ? 201 : 400);

      } else if (path.startsWith('/konsinyasi/') && method === 'PATCH') {
        const id = path.split('/')[2];
        const body = await request.json();
        supaUrl = `${BASE}/konsinyasi?id=eq.${id}`;
        res = await fetch(supaUrl, {
          method: 'PATCH',
          headers: HEADERS,
          body: JSON.stringify(body)
        });
        data = await res.json();
        if (!res.ok) return errorResponse(data.message || "Transaksi ditolak", 400);
        return jsonResponse(data[0]);

      } else if (path.startsWith('/konsinyasi/') && method === 'DELETE') {
        const id = path.split('/')[2];
        supaUrl = `${BASE}/konsinyasi?id=eq.${id}`;
        res = await fetch(supaUrl, { method: 'DELETE', headers: HEADERS });
        if (!res.ok) return errorResponse("Tidak dapat dihapus. Periksa stok dan transaksi terkait.", 400);
        return jsonResponse({ success: true });

      } else {
        return errorResponse('Endpoint tidak ditemukan', 404);
      }

    } catch (err) {
      console.error('Worker error:', err);
      return errorResponse(err.message);
    }
  }
};