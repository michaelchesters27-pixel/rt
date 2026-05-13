const { supabase, json } = require('./shared');
exports.handler = async (event) => {
  try {
    const db = supabase();
    if(event.httpMethod === 'POST'){
      const body = JSON.parse(event.body || '{}');
      const update = { id:'default', updated_at:new Date().toISOString() };
      ['symbol','scan_interval_minutes','pressure_alert_threshold','compression_threshold','trap_alert_threshold','active_from_hour','active_to_hour'].forEach(k=>{ if(body[k]!==undefined) update[k]=body[k]; });
      const { data, error } = await db.from('pressure_settings').upsert(update).select('*').single();
      if(error) throw error;
      return json(200, { ok:true, settings:data });
    }
    const { data, error } = await db.from('pressure_settings').select('*').eq('id','default').single();
    if(error) throw error;
    return json(200, { ok:true, settings:data });
  } catch(e) { return json(500, { ok:false, error:e.message }); }
};
