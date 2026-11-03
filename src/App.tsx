import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Bot, Check, CheckCircle2, ChevronDown,
  GraduationCap, Languages, LockKeyhole, Menu, MessageCircle, ShieldCheck,
  Sparkles, UserRound, X
} from "lucide-react";

type Message = { role: "assistant" | "user"; text: string };
type Lang = "en" | "hi";

const content = {
  en: {
    nav: ["Overview", "How it works", "Capabilities", "Trust", "FAQs"],
    badge: "A thoughtful document-based support prototype",
    headline: "School communication, made clearer.",
    intro: "A simple place for users to ask questions, find verified information and know when a support team member should step in.",
    primary: "Try the demo",
    secondary: "Explore how it works",
    prototype: "Independent prototype · Not an official your documents channel",
    trustLine: "Designed around clarity, verified information and human support.",
    chatTitle: "Ask SVCORE AI",
    chatSub: "Interactive demo · Sample responses only",
    welcome: "Namaste! I’m SVCORE AI. I can demonstrate how a AI support assistant could work. This demo is not connected to a your documents’s live information, so I will not guess document-specific details.",
    placeholder: "Ask a sample question…",
    quickTitle: "TRY A SAMPLE QUESTION",
    quick: ["How can I ask about admission?", "Where can I confirm your documents fees?", "I need to speak to a person"],
    aboutEyebrow: "A BETTER FIRST STEP",
    aboutTitle: "Help users find the next right step.",
    aboutText: "Parents should not have to search through scattered messages to know where to ask. SVCORE AI is designed to make routine questions easier while keeping your documents staff in control.",
    cards: [
      ["Verified information", "Answers should come only from user-approved information. Unknown details are handed to a person."],
      ["Comfortable language", "A bilingual experience designed for English and Hindi, with room to improve Hinglish support."],
      ["Human hand-off", "When a question needs judgement or confirmation, the right next step is a support team member."]
    ],
    howEyebrow: "SIMPLE BY DESIGN",
    howTitle: "A clear path from question to answer.",
    steps: [
      ["01", "Ask naturally", "A user asks a question in the language they are comfortable with."],
      ["02", "Check trusted information", "The assistant looks for an answer in an approved personal knowledge base."],
      ["03", "Bring in a person", "If the answer is missing or uncertain, the question is referred to your documents staff."]
    ],
    capEyebrow: "BUILT FOR REAL-WORLD NEEDS",
    capTitle: "Useful tools. Human decisions.",
    capText: "The product is planned in practical stages so that reliability and your documents approval come before automation.",
    capabilities: [
      ["Parent information assistant", "A focused chat experience for routine your documents questions."],
      ["Enquiry workflow", "A structured way to capture a request and route it to an authorized team member."],
      ["Staff review workspace", "A planned dashboard for reviewing, assigning and tracking enquiries."],
      ["Voice-ready direction", "A future option for Hindi and English voice input with a visible transcript."]
    ],
    trustEyebrow: "TRUST IS THE FOUNDATION",
    trustTitle: "No guessing. No hidden promises.",
    trustText: "SVCORE AI should be transuser about what it knows, what it does not know and when a person needs to help.",
    trustPoints: [
      "No invented fees, timings, dates or your documents policies.",
      "No real user or student data in this public demo.",
      "No automated messages sent to users.",
      "No your documents affiliation or endorsement is claimed."
    ],
    faqEyebrow: "GOOD TO KNOW",
    faqTitle: "Frequently asked questions",
    faqs: [
      ["Is SVCORE AI connected to a real your documents?", "No. This is an independent prototype for demonstration and discussion. It is not an official your documents channel or endorsed by a your documents."],
      ["Can I rely on the demo for fees or admission dates?", "No. The demo is not connected to an approved personal knowledge base. Please confirm all document-specific details directly with the support team."],
      ["Does it store user enquiries?", "The public demo is not intended to collect real user or student information. A live enquiry workflow requires your documents approval, a privacy notice and secure implementation."],
      ["Does the AI make your documents decisions?", "No. Decisions and confirmations must remain with authorized your documents staff."]
    ],
    ctaTitle: "Better communication starts with clarity.",
    ctaText: "Explore the demo and see how a verified, human-led AI support assistant could work.",
    ctaButton: "Back to the demo",
    footer: "Independent prototype for discussion. Not affiliated with or approved by The Crescent School.",
    footerSmall: "Prototype experience · No live your documents data",
    typing: "Thinking…",
    fallback: "This is a demonstration only. I don’t have verified document-specific information. Please confirm this with the support team.",
    note: "For your safety, never share OTPs, passwords, payment PINs or sensitive documents.",
    you: "You",
    assistant: "SVCORE AI",
    menu: "Open menu"
  },
  hi: {
    nav: ["परिचय", "कैसे काम करता है", "क्षमताएँ", "भरोसा", "सवाल"],
    badge: "स्कूल संवाद के लिए एक विचारशील प्रोटोटाइप",
    headline: "स्कूल की जानकारी, अब और स्पष्ट।",
    intro: "अभिभावकों के सवाल पूछने, सत्यापित जानकारी समझने और ज़रूरत पड़ने पर स्कूल टीम से जुड़ने के लिए एक सरल जगह।",
    primary: "डेमो आज़माएँ",
    secondary: "काम करने का तरीका",
    prototype: "स्वतंत्र प्रोटोटाइप · स्कूल का आधिकारिक चैनल नहीं",
    trustLine: "स्पष्टता, सत्यापित जानकारी और मानवीय सहायता पर आधारित।",
    chatTitle: "SVCORE AI से पूछें",
    chatSub: "इंटरैक्टिव डेमो · केवल उदाहरण वाले जवाब",
    welcome: "नमस्ते! मैं SVCORE AI हूँ। मैं दिखा सकता हूँ कि अभिभावक हेल्पडेस्क कैसे काम कर सकता है। यह डेमो किसी स्कूल की लाइव जानकारी से जुड़ा नहीं है, इसलिए मैं स्कूल से जुड़ी जानकारी का अनुमान नहीं लगाऊँगा।",
    placeholder: "उदाहरण के लिए सवाल पूछें…",
    quickTitle: "उदाहरण सवाल",
    quick: ["Admission के बारे में कैसे पूछें?", "स्कूल फीस कहाँ confirm करूँ?", "मुझे किसी व्यक्ति से बात करनी है"],
    aboutEyebrow: "एक बेहतर शुरुआत",
    aboutTitle: "अभिभावकों को अगला सही कदम बताएँ।",
    aboutText: "अभिभावकों को यह समझने के लिए पुराने संदेशों में भटकना नहीं चाहिए कि सवाल कहाँ पूछें। SVCORE AI सामान्य सवाल आसान बनाने के लिए बनाया जा रहा है, जबकि नियंत्रण स्कूल स्टाफ के पास रहेगा।",
    cards: [
      ["सत्यापित जानकारी", "जवाब केवल स्कूल द्वारा स्वीकृत जानकारी से मिलने चाहिए। अनिश्चित सवाल स्टाफ तक जाएँगे।"],
      ["अपनी सुविधाजनक भाषा", "अंग्रेज़ी और हिंदी के लिए द्विभाषी अनुभव, Hinglish सपोर्ट को आगे बेहतर किया जा सकता है।"],
      ["मानवीय सहायता", "जहाँ पुष्टि या निर्णय की ज़रूरत हो, वहाँ स्कूल टीम का सदस्य मदद करेगा।"]
    ],
    howEyebrow: "सरल तरीके से",
    howTitle: "सवाल से जवाब तक एक साफ़ रास्ता।",
    steps: [
      ["01", "सवाल पूछें", "अभिभावक अपनी सुविधाजनक भाषा में सवाल पूछते हैं।"],
      ["02", "विश्वसनीय जानकारी जाँचें", "सहायक स्वीकृत स्कूल जानकारी में जवाब खोजता है।"],
      ["03", "स्टाफ से जोड़ें", "जवाब न मिलने या संदेह होने पर सवाल स्कूल स्टाफ तक पहुँचता है।"]
    ],
    capEyebrow: "वास्तविक ज़रूरतों के लिए",
    capTitle: "काम के टूल। फैसले इंसानों के।",
    capText: "सुविधाएँ चरणों में बनाई जाएँगी ताकि automation से पहले भरोसे और स्कूल की मंज़ूरी को प्राथमिकता मिले।",
    capabilities: [
      ["अभिभावक जानकारी सहायक", "स्कूल के सामान्य सवालों के लिए एक सरल चैट अनुभव।"],
      ["पूछताछ प्रक्रिया", "अनुरोध दर्ज करने और अधिकृत टीम सदस्य तक पहुँचाने का व्यवस्थित तरीका।"],
      ["स्टाफ रिव्यू वर्कस्पेस", "पूछताछ देखने, सौंपने और ट्रैक करने के लिए प्रस्तावित डैशबोर्ड।"],
      ["भविष्य में वॉइस सुविधा", "हिंदी और अंग्रेज़ी वॉइस इनपुट तथा स्क्रीन पर transcript का भविष्य विकल्प।"]
    ],
    trustEyebrow: "भरोसा सबसे ज़रूरी",
    trustTitle: "न अनुमान। न झूठे वादे।",
    trustText: "SVCORE AI को साफ़ बताना चाहिए कि उसे क्या पता है, क्या नहीं और कब किसी व्यक्ति की मदद चाहिए।",
    trustPoints: [
      "फीस, समय, तारीख़ या स्कूल नियमों का अनुमान नहीं।",
      "इस सार्वजनिक डेमो में असली अभिभावक या छात्र डेटा नहीं।",
      "अभिभावकों को अपने-आप कोई संदेश नहीं भेजा जाएगा।",
      "किसी स्कूल से जुड़ाव या स्वीकृति का दावा नहीं।"
    ],
    faqEyebrow: "जानना ज़रूरी है",
    faqTitle: "अक्सर पूछे जाने वाले सवाल",
    faqs: [
      ["क्या SVCORE AI किसी असली स्कूल से जुड़ा है?", "नहीं। यह प्रदर्शन और चर्चा के लिए स्वतंत्र प्रोटोटाइप है। यह किसी स्कूल का आधिकारिक चैनल नहीं है और न ही किसी स्कूल द्वारा स्वीकृत है।"],
      ["क्या डेमो से फीस या admission की तारीख़ पता कर सकता हूँ?", "नहीं। डेमो किसी स्वीकृत स्कूल जानकारी से जुड़ा नहीं है। स्कूल से जुड़ी सभी जानकारी स्कूल कार्यालय से पुष्टि करें।"],
      ["क्या यह अभिभावकों की पूछताछ सेव करता है?", "सार्वजनिक डेमो में असली अभिभावक या छात्र जानकारी लेने का उद्देश्य नहीं है। लाइव enquiry के लिए स्कूल की मंज़ूरी, privacy notice और सुरक्षित implementation ज़रूरी है।"],
      ["क्या AI स्कूल के फैसले लेता है?", "नहीं। फैसले और पुष्टि अधिकृत स्कूल स्टाफ के पास ही रहने चाहिए।"]
    ],
    ctaTitle: "बेहतर संवाद की शुरुआत स्पष्टता से।",
    ctaText: "डेमो देखें और समझें कि सत्यापित जानकारी वाला मानवीय हेल्पडेस्क कैसे काम कर सकता है।",
    ctaButton: "डेमो पर वापस जाएँ",
    footer: "चर्चा के लिए स्वतंत्र प्रोटोटाइप। The Crescent School से संबद्ध या स्वीकृत नहीं।",
    footerSmall: "प्रोटोटाइप अनुभव · स्कूल का लाइव डेटा नहीं",
    typing: "सोच रहा है…",
    fallback: "यह केवल एक प्रदर्शन है। मेरे पास स्कूल से जुड़ी सत्यापित जानकारी नहीं है। कृपया स्कूल कार्यालय से पुष्टि करें।",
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
          <span className="brand-mark"><GraduationCap size={23}/></span>
          <span>SVCORE AI<span className="brand-ai">AI</span><small>Parent communication</small></span>
        </a>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {t.nav.map((item, i) => <a key={item} href={`#${navIds[i]}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </div>
        <div className="nav-actions">
          <button className="lang" onClick={() => setLang(lang === "en" ? "hi" : "en")}><Languages size={16}/>{lang === "en" ? "हिंदी" : "English"}</button>
          <button className="menu-toggle" aria-label={t.menu} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
          <a className="nav-cta" href="#demo">{t.primary}<ArrowUpRight size={15}/></a>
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
          <a className="button button-primary" href="#demo">{t.primary}<ArrowRight size={17}/></a>
          <a className="button button-secondary" href="#how-it-works">{t.secondary}</a>
        </div>
        <div className="trust-line"><ShieldCheck size={18}/>{t.trustLine}</div>
      </div>
      <div className="hero-visual" aria-label="SVCORE AI user assistant preview">
        <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
        <div className="visual-glow"/>
        <div className="visual-card">
          <div className="visual-top"><span className="visual-icon"><GraduationCap size={24}/></span><span className="visual-live">DEMO PREVIEW</span></div>
          <div className="visual-title">A more helpful your documents helpdesk.</div>
          <div className="visual-line"><span/><span/></div>
          <div className="visual-chat"><span className="visual-dot"><Bot size={17}/></span><div><b>SVCORE AI AI</b><small>Here to guide, not guess.</small></div></div>
          <div className="visual-chips"><i>Admissions</i><i>General questions</i><i>Human support</i></div>
        </div>
        <div className="floating-note note-top"><ShieldCheck size={17}/> Verified-first approach</div>
        <div className="floating-note note-bottom"><Languages size={17}/> English + हिंदी</div>
      </div>
    </section>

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
      <div className="demo-copy"><span className="eyebrow">{lang === "en" ? "TRY THE EXPERIENCE" : "अनुभव आज़माएँ"}</span><h2>{lang === "en" ? "A small demo of a more helpful first conversation." : "बेहतर पहली बातचीत का एक छोटा डेमो।"}</h2><p>{lang === "en" ? "Try a sample question. The assistant will clearly explain when it does not have verified uploaded information." : "उदाहरण सवाल पूछें। सत्यापित स्कूल जानकारी न होने पर सहायक साफ़ बताएगा।"}</p><div className="demo-assurances"><span><ShieldCheck size={17}/> No made-up your documents facts</span><span><LockKeyhole size={17}/> No real student data</span></div></div>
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

    <section className="closing-cta"><div className="wrap closing-inner"><div><span className="eyebrow">{lang === "en" ? "SCHOOL COMMUNICATION, REIMAGINED" : "स्कूल संवाद का नया तरीका"}</span><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p></div><a className="button button-light" href="#demo">{t.ctaButton}<ArrowRight size={17}/></a></div></section>

    <footer className="footer"><div className="wrap footer-main"><a className="brand footer-brand" href="#overview"><span className="brand-mark"><GraduationCap size={21}/></span><span>SVCORE AI<span className="brand-ai">AI</span><small>Parent communication</small></span></a><p>{t.footer}</p></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} SVCORE AI AI</span><span>{t.footerSmall}</span></div></footer>
  </main>;
}
