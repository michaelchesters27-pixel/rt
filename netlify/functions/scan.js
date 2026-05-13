const { supabase, json, londonParts, fetchCandles, analyse } = require('./shared');
exports.handler = async () => {
  try {
    const db = supabase();
    const { data: settings } = await db.from('pressure_settings').select('*').eq('id','default').single();
    const symbol = settings?.symbol || process.env.DEFAULT_SYMBOL || 'XAU/USD';
    const candles = await fetchCandles(symbol, '1min', 120);
    const result = analyse(candles);
    const lp = londonParts();
    const row = { london_time: lp.stamp, symbol, ...result };
    const { data, error } = await db.from('pressure_scans').insert(row).select('*').single();
    if (error) throw error;
    return json(200, { ok:true, app_name:'XAUUSD Pressure Scanner', scan:data });
  } catch (e) {
    return json(500, { ok:false, app_name:'XAUUSD Pressure Scanner', error:e.message });
  }
};
