import { useState } from "react";
import { ArrowUpRight, Bot, CheckCircle2, ChevronDown, GraduationCap, Languages, MessageCircle, ShieldCheck, Sparkles, UserRound } from "lucide-react";

type Message = { role: "assistant" | "user"; text: string };
const copy = {
  en: {
    eyebrow: "PARENT INFORMATION ASSISTANT",
    title: "A clearer way to get school information.",
    subtitle: "Ask a question in your language. SchoolSathi helps parents find the right information and know when to speak with the school team.",
    status: "Prototype · Not an official school channel",
    welcome: "Namaste! I’m SchoolSathi. I can help you navigate common school enquiries. School-specific details are being verified, so I’ll never guess them.",
    prompt: "Type your question…",
    quick: ["Admission process", "Fee details", "School timings", "Talk to a person"],
    note: "Please don’t share OTPs, passwords, payment PINs or sensitive documents here.",
    about: "Designed to make parent enquiries simpler",
    aboutText: "A focused helpdesk experience for common questions, with a clear handoff whenever a verified answer or staff member is needed.",
    verified: "Verified information only",
    verifiedText: "Unconfirmed school details are not presented as facts.",
    bilingual: "English + हिंदी",
    bilingualText: "Parents can ask in the language they are comfortable with.",
    handoff: "Human support",
    handoffText: "When the assistant cannot confirm something, it says so.",
    footer: "Independent prototype for discussion. Not affiliated with or approved by The Crescent School.",
    typing: "Checking…",
    error: "The assistant service is not connected yet. Please contact the school office directly for confirmed information.",
    generic: "I don’t have a verified answer for that school-specific question yet. I won’t guess. Please confirm it with the school office.",
    you: "You"
  },
  hi: {
    eyebrow: "अभिभावक जानकारी सहायक",
    title: "स्कूल की जानकारी पाने का आसान तरीका।",
    subtitle: "अपनी भाषा में सवाल पूछें। SchoolSathi सामान्य जानकारी समझने और ज़रूरत पड़ने पर स्कूल टीम से बात करने में मदद करेगा।",
    status: "प्रोटोटाइप · स्कूल का आधिकारिक चैनल नहीं",
    welcome: "नमस्ते! मैं SchoolSathi हूँ। मैं सामान्य स्कूल पूछताछ में मदद कर सकता हूँ। स्कूल से जुड़ी जानकारी अभी सत्यापित की जा रही है, इसलिए मैं अनुमान लगाकर जवाब नहीं दूँगा।",
    prompt: "अपना सवाल लिखें…",
    quick: ["Admission प्रक्रिया", "फीस की जानकारी", "स्कूल का समय", "किसी व्यक्ति से बात करें"],
    note: "यहाँ OTP, पासवर्ड, पेमेंट PIN या संवेदनशील दस्तावेज़ साझा न करें।",
    about: "अभिभावकों की पूछताछ को आसान बनाने के लिए",
    aboutText: "सामान्य सवालों के लिए एक सरल हेल्पडेस्क, और जहाँ ज़रूरत हो वहाँ स्कूल स्टाफ तक पहुँचने का स्पष्ट तरीका।",
    verified: "सिर्फ सत्यापित जानकारी",
    verifiedText: "अपुष्ट स्कूल जानकारी को तथ्य की तरह नहीं बताया जाएगा।",
    bilingual: "English + हिंदी",
    bilingualText: "अभिभावक अपनी सुविधानुसार भाषा में पूछ सकते हैं।",
    handoff: "मानवीय सहायता",
    handoffText: "पुष्टि न होने पर सहायक साफ़ बताएगा।",
    footer: "चर्चा के लिए स्वतंत्र प्रोटोटाइप। The Crescent School से संबद्ध या स्वीकृत नहीं।",
    typing: "जाँच रहा है…",
    error: "AI सेवा अभी कनेक्ट नहीं है। सही जानकारी के लिए कृपया सीधे स्कूल कार्यालय से संपर्क करें।",
    generic: "इस स्कूल-विशेष सवाल का सत्यापित जवाब अभी मेरे पास नहीं है। मैं अनुमान नहीं लगाऊँगा। कृपया स्कूल कार्यालय से पुष्टि करें।",
    you: "आप"
  }
};

export default function App() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", text: copy.en.welcome }]);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const t = copy[lang];

  async function send(value = question) {
    const text = value.trim();
    if (!text || busy) return;
    setMessages(m => [...m, { role: "user", text }]);
    setQuestion("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, language: lang })
      });
      const data = await response.json();
      setMessages(m => [...m, { role: "assistant", text: typeof data.reply === "string" ? data.reply : t.generic }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", text: t.error }]);
    } finally { setBusy(false); }
  }

  return <main>
    <nav className="nav wrap">
      <a className="brand" href="#" aria-label="SchoolSathi home"><span className="brand-mark"><GraduationCap size={22}/></span><span>SchoolSathi<span className="brand-ai">AI</span><small>Parent helpdesk</small></span></a>
      <div className="nav-right"><span className="prototype"><span/> {t.status}</span><button className="lang" onClick={() => setLang(lang === "en" ? "hi" : "en")}><Languages size={16}/>{lang === "en" ? "हिंदी" : "English"}</button></div>
    </nav>

    <section className="hero wrap">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={14}/> {t.eyebrow}</div>
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
        <div className="trust-line"><ShieldCheck size={17}/>{lang === "en" ? "Clear answers. No made-up school information." : "स्पष्ट जवाब। स्कूल की जानकारी में कोई अनुमान नहीं।"}</div>
      </div>
      <div className="chat-card">
        <div className="chat-head">
          <div className="bot-avatar"><Bot size={21}/></div>
          <div className="chat-heading"><strong>SchoolSathi AI</strong><span><i/> {lang === "en" ? "Parent assistant" : "अभिभावक सहायक"}</span></div>
          <span className="secure"><ShieldCheck size={15}/></span>
        </div>
        <div className="chat-body" aria-live="polite">
          {messages.map((m, i) => <div className={`message-row ${m.role}`} key={i}>
            {m.role === "assistant" && <div className="mini-avatar"><Bot size={15}/></div>}
            <div className="bubble">{m.text}</div>
            {m.role === "user" && <div className="mini-avatar user-avatar"><UserRound size={15}/></div>}
          </div>)}
          {busy && <div className="typing">{t.typing}</div>}
        </div>
        <div className="quick-wrap"><span className="quick-label">{lang === "en" ? "QUICK QUESTIONS" : "जल्दी पूछें"}</span><div className="quick-list">{t.quick.map(q => <button key={q} onClick={() => send(q)}>{q}<ArrowUpRight size={13}/></button>)}</div></div>
        <form className="composer" onSubmit={e => {e.preventDefault(); void send();}}>
          <input value={question} onChange={e => setQuestion(e.target.value)} placeholder={t.prompt} aria-label={t.prompt}/>
          <button disabled={!question.trim() || busy} aria-label="Send message"><ArrowUpRight size={19}/></button>
        </form>
        <p className="privacy-note">{t.note}</p>
      </div>
    </section>

    <section className="features wrap">
      <div className="section-intro"><span className="eyebrow">{lang === "en" ? "BUILT AROUND TRUST" : "भरोसे को ध्यान में रखकर"}</span><h2>{t.about}</h2><p>{t.aboutText}</p></div>
      <div className="feature-grid">
        <article><div className="feature-icon blue"><CheckCircle2/></div><h3>{t.verified}</h3><p>{t.verifiedText}</p></article>
        <article><div className="feature-icon violet"><Languages/></div><h3>{t.bilingual}</h3><p>{t.bilingualText}</p></article>
        <article><div className="feature-icon mint"><MessageCircle/></div><h3>{t.handoff}</h3><p>{t.handoffText}</p></article>
      </div>
    </section>
    <footer className="wrap footer"><div className="brand footer-brand"><span className="brand-mark"><GraduationCap size={19}/></span><span>SchoolSathi<span className="brand-ai">AI</span></span></div><p>{t.footer}</p></footer>
  </main>;
}