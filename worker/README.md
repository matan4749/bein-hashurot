# מפתח Gemini מובנה, בלי לחשוף אותו

1. מוציאים מפתח חינמי: https://aistudio.google.com/apikey
2. נכנסים ל-https://dash.cloudflare.com, ואז **Workers & Pages** ← **Create** ← **Create Worker**. נותנים שם (למשל `bein-hashurot`) ולוחצים **Deploy**.
3. **Edit code**: מוחקים את מה שיש, מדביקים את התוכן של `worker.js` ולוחצים **Deploy**.
4. **Settings** ← **Variables and Secrets**:
   - `GEMINI_KEY`: המפתח, מסוג **Secret**.
   - `ALLOWED_ORIGIN`: `https://matan4749.github.io`
5. מעתיקים את כתובת ה-Worker (משהו כמו `https://bein-hashurot.xxx.workers.dev`) ושמים אותה ב-`config.js` בשדה `proxyUrl`.

החשבון ב-Cloudflare חינמי וכולל 100 אלף בקשות ביום. המגבלה האמיתית היא המכסה החינמית של Gemini.
