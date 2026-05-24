// Adapter for the AI voice agent.
// v1: stub returning a scripted simulation.
// v2: replace `simulateCall` body with a fetch/WebSocket call to the real endpoint.

export type Turn = {
  speaker: "user" | "bot";
  text: string;
  latencyMs?: number;
};

export type Language = {
  code: string;
  label: string;
  sampleGreeting: string;
};

export const supportedLanguages: Language[] = [
  { code: "en", label: "English", sampleGreeting: "Hi, this is Hero. Got a minute?" },
  { code: "hi", label: "हिन्दी", sampleGreeting: "नमस्ते, मैं हीरो से बोल रहा हूँ।" },
  { code: "mr", label: "मराठी", sampleGreeting: "नमस्कार, मी हीरो कडून बोलतोय." },
  { code: "ta", label: "தமிழ்", sampleGreeting: "வணக்கம், நான் ஹீரோவில் இருந்து பேசுகிறேன்." },
  { code: "te", label: "తెలుగు", sampleGreeting: "నమస్తే, నేను హీరో నుండి మాట్లాడుతున్నాను." },
  { code: "kn", label: "ಕನ್ನಡ", sampleGreeting: "ನಮಸ್ಕಾರ, ನಾನು ಹೀರೋ ಇಂದ ಮಾತಾಡುತ್ತಿದ್ದೇನೆ." },
  { code: "bn", label: "বাংলা", sampleGreeting: "নমস্কার, আমি হিরো থেকে বলছি।" },
  { code: "gu", label: "ગુજરાતી", sampleGreeting: "નમસ્તે, હું હીરો થી બોલું છું." },
  { code: "ml", label: "മലയാളം", sampleGreeting: "നമസ്കാരം, ഞാൻ ഹീറോവിൽ നിന്നാണ്." },
  { code: "pa", label: "ਪੰਜਾਬੀ", sampleGreeting: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ ਹੀਰੋ ਤੋਂ ਬੋਲ ਰਿਹਾ ਹਾਂ।" },
  { code: "or", label: "ଓଡ଼ିଆ", sampleGreeting: "ନମସ୍କାର, ମୁଁ ହିରୋରୁ କହୁଛି।" },
  { code: "as", label: "অসমীয়া", sampleGreeting: "নমস্কাৰ, মই হিৰোৰ পৰা কৈ আছোঁ।" },
  { code: "ur", label: "اردو", sampleGreeting: "السلام علیکم، میں ہیرو سے بات کر رہا ہوں۔" },
  { code: "es", label: "Español", sampleGreeting: "Hola, soy de Hero. ¿Tiene un minuto?" },
  { code: "fr", label: "Français", sampleGreeting: "Bonjour, je suis de Hero. Avez-vous une minute ?" },
  { code: "de", label: "Deutsch", sampleGreeting: "Hallo, ich bin von Hero. Haben Sie eine Minute?" },
  { code: "ar", label: "العربية", sampleGreeting: "مرحباً، أنا من هيرو. هل لديك دقيقة؟" },
  { code: "pt", label: "Português", sampleGreeting: "Olá, sou da Hero. Tem um minuto?" },
  { code: "it", label: "Italiano", sampleGreeting: "Ciao, sono di Hero. Hai un minuto?" },
  { code: "ja", label: "日本語", sampleGreeting: "こんにちは、ヒーローからお電話しています。" },
  { code: "ko", label: "한국어", sampleGreeting: "안녕하세요, 히어로에서 연락드립니다." },
  { code: "zh", label: "中文", sampleGreeting: "您好，我是 Hero 的代表，请问您方便吗？" },
];

const scriptedTurns: Turn[] = [
  { speaker: "bot", text: "GREETING", latencyMs: 620 },
  { speaker: "user", text: "Sure, who is this?" },
  { speaker: "bot", text: "I'm with Hero — looking at your interest in our doctorate program last week.", latencyMs: 780 },
  { speaker: "user", text: "Oh right. I haven't decided yet." },
  { speaker: "bot", text: "Totally fair. Quick question — was it the timing or the fee structure?", latencyMs: 690 },
  { speaker: "user", text: "Honestly, the fees." },
  { speaker: "bot", text: "Got it. We have a 24-month no-cost EMI option. Want me to send the breakdown?", latencyMs: 740 },
  { speaker: "user", text: "Yeah, please." },
  { speaker: "bot", text: "Done. You'll see it in 30 seconds. Talk soon.", latencyMs: 580 },
];

/**
 * Returns a scripted simulation of a call in the chosen language.
 * Wire to the real REST/WebSocket endpoint in v2 by replacing the body.
 */
export function simulateCall(lang: Language): Turn[] {
  return scriptedTurns.map((turn) =>
    turn.text === "GREETING" ? { ...turn, text: lang.sampleGreeting } : turn
  );
}
