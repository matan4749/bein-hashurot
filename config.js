// הגדרות ה-AI המובנה באתר.
// מומלץ: proxyUrl, כתובת של Cloudflare Worker (ראו worker/README.md). המפתח נשאר סודי בשרת.
// אפשרות פשוטה יותר: geminiKey, אבל אז כל מי שנכנס לאתר יכול לראות את המפתח ולהשתמש בו.
window.BS_CONFIG = {
  proxyUrl: '',
  geminiKey: 'AQ.Ab8RN6KkpEnowM3rTmkxcyRVMcYIcsTMGzWqL0khh_i06D3zuQ',
  model: 'gemini-flash-latest'
};
