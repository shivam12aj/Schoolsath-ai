import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Bot, Check, CheckCircle2, ChevronDown,
  BrainCircuit, Languages, LockKeyhole, Menu, MessageCircle, ShieldCheck,
  Sparkles, UserRound, X
} from "lucide-react";

type Message = { role: "assistant" | "user"; text: string };
type Lang = "en" | "hi";

const content = {
  en: {
    nav: ["Overview", "How it works", "Capabilities", "Trust", "FAQs"],
    badge: "Your information. One intelligent assistant.",
    headline: "Your knowledge, understood.",
    intro: "Upload documents, ask questions in natural language, and get answers grounded in the information you provide.",
    primary: "Create your workspace",
    secondary: "Explore how it works",
    prototype: "Document-powered AI · Built around your knowledge",
    trustLine: "Designed around clarity, verified information and human support.",
    chatTitle: "Ask SVCORE AI",
    chatSub: "Interactive demo · Sample responses only",
    welcome: "Namaste! I’m SVCORE AI. This demo shows how an assistant can help you explore information. It is not connected to your private documents yet, so I will not invent document-specific answers.",
    placeholder: "Ask a sample question…",
    quickTitle: "TRY A SAMPLE QUESTION",
    quick: ["What can I ask about my documents?", "How do I find a specific detail in a file?", "I need to speak to a person"],
    aboutEyebrow: "A BETTER FIRST STEP",
    aboutTitle: "Turn your documents into useful answers.",
    aboutText: "Whether you run a business, manage a team, serve customers or organise personal knowledge, important information often lives in PDFs, Word files, spreadsheets, manuals and notes. SVCORE AI helps make that information easier to find and understand.",
    cards: [
      ["Verified information", "Answers are grounded in your uploaded sources. Missing or conflicting details are clearly flagged."],
      ["Comfortable language", "Ask naturally in English, Hindi or Hinglish. More languages can be added over time."],
      ["Source transparency", "The assistant should identify supporting files and explain when information is missing or conflicting."]
    ],
    howEyebrow: "SIMPLE BY DESIGN",
    howTitle: "A clear path from question to answer.",
    steps: [
      ["01", "Ask naturally", "You ask a question in the language you are comfortable with."],
      ["02", "Check trusted information", "The assistant searches your private knowledge base for relevant passages."],
      ["03", "Bring in a person", "If the answer is missing or uncertain, the assistant should say so and explain what information is needed."]
    ],
    capEyebrow: "BUILT FOR REAL-WORLD NEEDS",
    capTitle: "Useful tools. Human decisions.",
    capText: "The product is planned in practical stages so that privacy, reliability and user control come before automation.",
    capabilities: [
      ["Personal knowledge assistant", "Ask questions about your uploaded documents and workspace knowledge."],
      ["Enquiry workflow", "A structured way to organise requests and route them to the right person, when enabled."],
      ["Staff review workspace", "A planned dashboard for reviewing, assigning and tracking enquiries."],
      ["Voice-ready direction", "A future option for Hindi and English voice input with a visible transcript."]
    ],
    trustEyebrow: "TRUST IS THE FOUNDATION",
    trustTitle: "No guessing. No hidden promises.",
    trustText: "SVCORE AI should be transparent about what it knows, what it does not know and which source supports an answer.",
    trustPoints: [
      "No invented facts, dates, figures, policies or instructions.",
      "Do not upload sensitive personal data unless you have a lawful reason and the workspace is configured for it.",
      "No automated messages sent to users.",
      "No third-party affiliation or endorsement is claimed."
    ],
    faqEyebrow: "GOOD TO KNOW",
    faqTitle: "Frequently asked questions",
    faqs: [
      ["Is SVCORE AI connected to my documents?", "Not yet. This public demo is not connected to your private workspace or documents."],
      ["Can I rely on the demo for important decisions?", "No. The demo is not connected to your private knowledge base. Verify important details in the original source."],
      ["Does it store my questions?", "This public demo is not a private workspace. A live account needs secure authentication, clear consent and a privacy notice."],
      ["Does the AI make decisions for me?", "No. You remain responsible for important decisions and should verify critical information."]
    ],
    ctaTitle: "Better decisions start with clear information.",
    ctaText: "See how your documents can become searchable, understandable knowledge.",
    ctaButton: "Back to the demo",
    footer: "Independent product prototype. Features shown as planned are not necessarily live.",
    footerSmall: "Prototype experience · No live private workspace data",
    typing: "Thinking…",
    fallback: "This is a public demo and is not connected to your private workspace. Please check the original source document for verified details.",
    note: "For your safety, never share OTPs, passwords, payment PINs or sensitive documents.",
    you: "You",
    assistant: "SVCORE AI",
    menu: "Open menu"
  },
  hi: {
    nav: ["परिचय", "कैसे काम करता है", "क्षमताएँ", "भरोसा", "सवाल"],
    badge: "आपके दस्तावेज़ों से समझदार AI सहायता",
    headline: "आपकी जानकारी, अब आसानी से समझें।",
    intro: "अपने दस्तावेज़ों में जानकारी खोजने, सवाल पूछने और सही अगला कदम समझने की एक सरल जगह।",
    primary: "अपना workspace बनाएँ",
    secondary: "काम करने का तरीका",
    prototype: "दस्तावेज़-आधारित AI · आपके नियंत्रण में",
    trustLine: "स्पष्टता, सत्यापित जानकारी और मानवीय सहायता पर आधारित।",
    chatTitle: "SVCORE AI से पूछें",
    chatSub: "इंटरैक्टिव डेमो · केवल उदाहरण वाले जवाब",
    welcome: "नमस्ते! मैं SVCORE AI हूँ। यह डेमो दिखाता है कि AI आपके दस्तावेज़ों की जानकारी समझने में कैसे मदद कर सकता है। अभी यह आपकी निजी files से जुड़ा नहीं है, इसलिए मैं कोई जानकारी गढ़कर नहीं बताऊँगा।",
    placeholder: "उदाहरण के लिए सवाल पूछें…",
    quickTitle: "उदाहरण सवाल",
    quick: ["मैं अपने documents से क्या पूछ सकता हूँ?", "किसी file में खास जानकारी कैसे खोजूँ?", "मुझे किसी व्यक्ति से बात करनी है"],
    aboutEyebrow: "एक बेहतर शुरुआत",
    aboutTitle: "आपके documents से सही जानकारी खोजें।",
    aboutText: "आपका business हो, team हो या personal work—जरूरी जानकारी अक्सर PDF, Word files, spreadsheets और notes में बिखरी होती है। SVCORE AI उस जानकारी को खोजना और समझना आसान बनाता है।",
    cards: [
      ["सत्यापित जानकारी", "जवाब आपके दिए गए documents पर आधारित होंगे। जानकारी न मिलने या टकराने पर AI साफ बताएगा।"],
      ["अपनी सुविधाजनक भाषा", "English, Hindi और Hinglish में सवाल पूछें। आगे और भाषाएँ जोड़ी जा सकती हैं।"],
      ["स्रोत की स्पष्टता", "AI संबंधित files का आधार बताएगा और जानकारी न मिलने या टकराने पर साफ़ बताएगा।"]
    ],
    howEyebrow: "सरल तरीके से",
    howTitle: "सवाल से जवाब तक एक साफ़ रास्ता।",
    steps: [
      ["01", "सवाल पूछें", "आप अपनी सुविधाजनक भाषा में सवाल पूछते हैं।"],
      ["02", "विश्वसनीय जानकारी जाँचें", "सहायक आपके निजी knowledge base में संबंधित जानकारी खोजता है।"],
      ["03", "स्टाफ से जोड़ें", "जवाब न मिलने या संदेह होने पर सवाल संबंधित व्यक्ति तक पहुँचता है।"]
    ],
    capEyebrow: "वास्तविक ज़रूरतों के लिए",
    capTitle: "काम के टूल। फैसले इंसानों के।",
    capText: "सुविधाएँ चरणों में बनाई जाएँगी ताकि automation से पहले privacy, भरोसे और user control को प्राथमिकता मिले।",
    capabilities: [
      ["आपका document assistant", "आपके documents से जुड़े सवालों के लिए सरल chat अनुभव।"],
      ["पूछताछ प्रक्रिया", "अनुरोध दर्ज करने और अधिकृत टीम सदस्य तक पहुँचाने का व्यवस्थित तरीका।"],
      ["स्टाफ रिव्यू वर्कस्पेस", "पूछताछ देखने, सौंपने और ट्रैक करने के लिए प्रस्तावित डैशबोर्ड।"],
      ["भविष्य में वॉइस सुविधा", "हिंदी और अंग्रेज़ी वॉइस इनपुट तथा स्क्रीन पर transcript का भविष्य विकल्प।"]
    ],
    trustEyebrow: "भरोसा सबसे ज़रूरी",
    trustTitle: "न अनुमान। न झूठे वादे।",
    trustText: "SVCORE AI को साफ़ बताना चाहिए कि उसे क्या पता है, क्या नहीं और कब किसी व्यक्ति की मदद चाहिए।",
    trustPoints: [
      "तथ्य, तारीख़, रकम या नियमों का अनुमान नहीं।",
      "इस सार्वजनिक डेमो में निजी या संवेदनशील data साझा न करें।",
      "आपकी अनुमति के बिना कोई बाहरी संदेश नहीं भेजा जाएगा।",
      "किसी तीसरे पक्ष से जुड़ाव या स्वीकृति का दावा नहीं।"
    ],
    faqEyebrow: "जानना ज़रूरी है",
    faqTitle: "अक्सर पूछे जाने वाले सवाल",
    faqs: [
      ["क्या SVCORE AI मेरे documents से जुड़ा है?", "अभी नहीं। यह सार्वजनिक डेमो आपकी निजी files या workspace से जुड़ा नहीं है।"],
      ["क्या demo महत्वपूर्ण जानकारी दे सकता है?", "नहीं। डेमो किसी आपकी उपलब्ध कराई जानकारी से जुड़ा नहीं है। महत्वपूर्ण जानकारी original document से verify करें।"],
      ["क्या मेरी निजी जानकारी इस demo में सुरक्षित है?", "यह सार्वजनिक demo निजी documents या account-specific workspace data से जुड़ा नहीं है। Private workspace उपलब्ध होने से पहले secure login, अलग-अलग account storage और access controls पूरे होने ज़रूरी हैं।"],
      ["क्या AI मेरे लिए फैसले लेता है?", "नहीं। फैसले और पुष्टि अधिकृत संबंधित व्यक्ति के पास ही रहने चाहिए।"]
    ],
    ctaTitle: "बेहतर जानकारी, बेहतर फैसले।",
    ctaText: "देखें कि आपके documents कैसे searchable और उपयोगी knowledge बन सकते हैं।",
    ctaButton: "डेमो पर वापस जाएँ",
    footer: "स्वतंत्र product prototype। दिखाई गई planned सुविधाएँ जरूरी नहीं कि live हों।",
    footerSmall: "प्रोटोटाइप अनुभव · निजी workspace अभी connect नहीं है",
    typing: "सोच रहा है…",
    fallback: "यह केवल एक demo है। मेरे पास आपके निजी workspace के documents से सत्यापित जानकारी उपलब्ध नहीं है। कृपया मूल source document जाँचें।",
    note: "सुरक्षा के लिए OTP, पासवर्ड, पेमेंट PIN या संवेदनशील दस्तावेज़ साझा न करें।",
    you: "आप",
    assistant: "SVCORE AI",
    menu: "मेन्यू खोलें"
  }
};

const icons = [CheckCircle2, Languages, MessageCircle, LockKeyhole];

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", text: content.en.welcome }]);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const t = content[lang];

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
      setMessages(m => [...m, { role: "assistant", text: typeof data.reply === "string" ? data.reply : t.fallback }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", text: t.fallback }]);
    } finally {
      setBusy(false);
    }
  }

  const navIds = ["overview", "how-it-works", "capabilities", "trust", "faqs"];

  return <main>
    <header className="site-header">
      <nav className="nav wrap" aria-label="Main navigation">
        <a className="brand" href="#overview" aria-label="SVCORE AI home">
          <span className="brand-mark"><BrainCircuit size={23}/></span>
          <span>SVCORE AI<small>Your knowledge</small></span>
        </a>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {t.nav.map((item, i) => <a key={item} href={`#${navIds[i]}`} onClick={() => setMenuOpen(false)}>{item}</a>)}<a href="/blog" onClick={() => setMenuOpen(false)}>Blog</a><a href="/founder" onClick={() => setMenuOpen(false)}>Founder</a><a href="/admin" onClick={() => setMenuOpen(false)}>Admin</a><a href="/login" onClick={() => setMenuOpen(false)}>Login</a>
        </div>
        <div className="nav-actions">
          <a className="nav-signin" href="/login">Sign in</a>
          <button className="lang" onClick={() => setLang(lang === "en" ? "hi" : "en")}><Languages size={16}/>{lang === "en" ? "हिंदी" : "English"}</button>
          <button className="menu-toggle" aria-label={t.menu} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
          <button className="nav-cta" onClick={() => setAccountOpen(true)}>Create workspace<ArrowUpRight size={15}/></button>
        </div>
      </nav>
    </header>

    <section className="hero wrap" id="overview">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={14}/>{t.badge}</div>
        <div className="hero-pill"><span/> {t.prototype}</div>
        <h1>{t.headline}</h1>
        <p className="hero-description">{t.intro}</p>
        <div className="hero-actions">
          <button className="button button-primary" onClick={() => setAccountOpen(true)}>{t.primary}<ArrowRight size={17}/></button>
          <a className="button button-secondary" href="#demo">Try the demo</a>
          <a className="hero-how-link" href="#how-it-works">{t.secondary}</a>
        </div>
        <div className="trust-line"><ShieldCheck size={18}/>{t.trustLine}</div>
      </div>
      <div className="hero-visual" aria-label="SVCORE AI user assistant preview">
        <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
        <div className="visual-glow"/>
        <div className="visual-card">
          <div className="visual-top"><span className="visual-icon"><BrainCircuit size={24}/></span><span className="visual-live">DEMO PREVIEW</span></div>
          <div className="visual-title">Your documents. Clear answers.</div>
          <div className="visual-line"><span/><span/></div>
          <div className="visual-chat"><span className="visual-dot"><Bot size={17}/></span><div><b>SVCORE AI</b><small>Here to guide, not guess.</small></div></div>
          <div className="visual-chips"><i>Business operations</i><i>General questions</i><i>Source references</i></div>
        </div>
        <div className="floating-note note-top"><ShieldCheck size={17}/> Verified-first approach</div>
        <div className="floating-note note-bottom"><Languages size={17}/> English + हिंदी</div>
      </div>
    </section>

    {accountOpen && <div className="account-overlay" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setAccountOpen(false); }}><section className="account-modal" role="dialog" aria-modal="true" aria-labelledby="account-title"><button className="account-close" onClick={() => setAccountOpen(false)} aria-label="Close"><X size={19}/></button><div className="account-modal-icon"><BrainCircuit size={25}/></div><span className="eyebrow">YOUR OWN AI WORKSPACE</span><h2 id="account-title">Your information. Your workspace.</h2><p>Create a dedicated space for your documents and get answers based on the information you provide. Sign-in is being prepared and is not active yet.</p><div className="account-modal-actions"><a className="button button-primary" href="/login">Continue to sign in<ArrowRight size={16}/></a><button className="button button-secondary" onClick={() => { setAccountOpen(false); document.getElementById("demo")?.scrollIntoView({behavior:"smooth"}); }}>Explore the demo</button></div><div className="account-modal-note"><ShieldCheck size={16}/> No password or OTP is collected until secure sign-in is enabled.</div></section></div>}

    <section className="trust-strip"><div className="wrap trust-strip-inner"><span><Check size={15}/> {t.trustPoints[0]}</span><span><Check size={15}/> {t.trustPoints[1]}</span><span><Check size={15}/> {t.trustPoints[2]}</span></div></section>

    <section className="section wrap intro-section">
      <div className="section-heading"><span className="eyebrow">{t.aboutEyebrow}</span><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p></div>
      <div className="value-grid">{t.cards.map((card, i) => { const Icon = icons[i]; return <article className="value-card" key={card[0]}><div className={`value-icon value-${i}`}><Icon size={21}/></div><h3>{card[0]}</h3><p>{card[1]}</p></article>; })}</div>
    </section>

    <section className="section process-section" id="how-it-works"><div className="wrap">
      <div className="section-heading centered"><span className="eyebrow">{t.howEyebrow}</span><h2>{t.howTitle}</h2></div>
      <div className="steps-grid">{t.steps.map((s, i) => <article className="step-card" key={s[0]}><div className="step-number">{s[0]}</div><div className="step-connector">{i < 2 && <span/>}</div><h3>{s[1]}</h3><p>{s[2]}</p></article>)}</div>
    </div></section>

    <section className="section wrap capabilities-section" id="capabilities">
      <div className="section-heading"><span className="eyebrow">{t.capEyebrow}</span><h2>{t.capTitle}</h2><p>{t.capText}</p></div>
      <div className="capability-grid">{t.capabilities.map((c, i) => <article className="capability-card" key={c[0]}><div className="capability-top"><span>0{i+1}</span><ArrowUpRight size={17}/></div><h3>{c[0]}</h3><p>{c[1]}</p><small>{i === 3 ? "FUTURE DIRECTION" : "PLANNED CAPABILITY"}</small></article>)}</div>
    </section>

    <section className="demo-section" id="demo"><div className="wrap demo-layout">
      <div className="demo-copy"><span className="eyebrow">{lang === "en" ? "TRY THE EXPERIENCE" : "अनुभव आज़माएँ"}</span><h2>{lang === "en" ? "A small demo of a more helpful first conversation." : "बेहतर पहली बातचीत का एक छोटा डेमो।"}</h2><p>{lang === "en" ? "Try a sample question. The assistant will clearly explain when it does not have verified uploaded information." : "उदाहरण सवाल पूछें। सत्यापित जानकारी न होने पर सहायक साफ़ बताएगा।"}</p><div className="demo-assurances"><span><ShieldCheck size={17}/> No made-up facts</span><span><LockKeyhole size={17}/> Do not share private data</span></div></div>
      <div className="chat-card">
        <div className="chat-head"><div className="bot-avatar"><Bot size={21}/></div><div className="chat-heading"><strong>{t.chatTitle}</strong><span><i/> {t.chatSub}</span></div><span className="secure"><ShieldCheck size={16}/></span></div>
        <div className="chat-body" aria-live="polite">{messages.map((m, i) => <div className={`message-row ${m.role}`} key={i}>{m.role === "assistant" && <div className="mini-avatar"><Bot size={15}/></div>}<div className="bubble">{m.text}</div>{m.role === "user" && <div className="mini-avatar user-avatar"><UserRound size={15}/></div>}</div>)}{busy && <div className="typing">{t.typing}</div>}</div>
        <div className="quick-wrap"><span className="quick-label">{t.quickTitle}</span><div className="quick-list">{t.quick.map(q => <button key={q} onClick={() => void send(q)}>{q}<ArrowUpRight size={13}/></button>)}</div></div>
        <form className="composer" onSubmit={e => { e.preventDefault(); void send(); }}><input value={question} onChange={e => setQuestion(e.target.value)} placeholder={t.placeholder} aria-label={t.placeholder}/><button disabled={!question.trim() || busy} aria-label="Send message"><ArrowUpRight size={19}/></button></form>
        <p className="privacy-note">{t.note}</p>
      </div>
    </div></section>

    <section className="section trust-section" id="trust"><div className="wrap trust-layout">
      <div className="trust-symbol"><div><ShieldCheck size={45}/></div><span/><span/></div>
      <div className="trust-copy"><span className="eyebrow">{t.trustEyebrow}</span><h2>{t.trustTitle}</h2><p>{t.trustText}</p><ul>{t.trustPoints.map(p => <li key={p}><CheckCircle2 size={17}/>{p}</li>)}</ul></div>
    </div></section>

    <section className="section wrap faq-section" id="faqs"><div className="section-heading"><span className="eyebrow">{t.faqEyebrow}</span><h2>{t.faqTitle}</h2></div><div className="faq-list">{t.faqs.map((f, i) => <article className={`faq-item ${openFaq === i ? "active" : ""}`} key={f[0]}><button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}><span>{f[0]}</span><ChevronDown size={19}/></button>{openFaq === i && <p>{f[1]}</p>}</article>)}</div></section>

    <section className="closing-cta"><div className="wrap closing-inner"><div><span className="eyebrow">{lang === "en" ? "YOUR KNOWLEDGE, REIMAGINED" : "आपकी जानकारी का नया तरीका"}</span><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p></div><button className="button button-light" onClick={() => setAccountOpen(true)}>Create your workspace<ArrowRight size={17}/></button></div></section>

    <footer className="footer"><div className="wrap footer-main"><a className="brand footer-brand" href="#overview"><span className="brand-mark"><BrainCircuit size={21}/></span><span>SVCORE AI<small>Your knowledge</small></span></a><p>{t.footer}</p><nav className="footer-links" aria-label="Company"><a href="/blog">Blog</a><a href="/founder">Founder</a><a href="/admin">Admin</a><a href="/login">Login</a></nav></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} SVCORE AI</span><span>{t.footerSmall}</span></div></footer>
  </main>;
}
