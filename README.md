# XAUUSD Pressure Scanner

A Gold pressure and intent scanner. This is not a direct entry scanner. It reads compression, pressure, trap risk, failed breakouts, repeated attacks and expansion threat.

## Supabase
Run:

`supabase/schema.sql`

## Netlify environment variables

TWELVEDATA_API_KEY=your_key
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
APP_TIMEZONE=Europe/London
DEFAULT_SYMBOL=XAU/USD

## Test endpoints

/api/status
/api/scan
/api/history

## Recommended use
Run beside Liquidity Sweep, Expansion Continuation, Hourly Engine and the Referee. This scanner helps show whether Gold pressure is building before a move.
