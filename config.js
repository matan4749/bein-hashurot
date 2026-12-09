// הגדרות ה-AI המובנה באתר. כברירת מחדל האתר משתמש ב-Puter (חינמי, בלי מפתח): כל גולש מתחבר לחשבון Puter חינמי משלו.
// מומלץ: proxyUrl, כתובת של Cloudflare Worker (ראו worker/README.md). המפתח נשאר סודי בשרת.
// אפשרות פשוטה יותר: geminiKey, אבל אז כל מי שנכנס לאתר יכול לראות את המפתח ולהשתמש בו.
window.BS_CONFIG = {
  proxyUrl: '',
  geminiKey: '',
  model: 'gemini-flash-latest'
};
