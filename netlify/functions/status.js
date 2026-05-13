const { supabase, json } = require('./shared');
exports.handler = async () => {
  try {
    const db = supabase();
    const { data: settings } = await db.from('pressure_settings').select('*').eq('id','default').single();
    const { data: latest } = await db.from('pressure_scans').select('*').order('created_at',{ascending:false}).limit(1);
    return json(200, { ok:true, settings, latest: latest?.[0] || null });
  } catch(e) { return json(500, { ok:false, error:e.message }); }
};
