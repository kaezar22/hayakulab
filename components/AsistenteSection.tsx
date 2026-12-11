import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { EMAIL } from "@/lib/site";

// Producto: Hayaku Asistente (asistente personal por WhatsApp).
// El texto en español es el oficial; inglés y chino son traducciones.

type Feature = [string, string]; // [frase en negrita, resto]
type Msg = { from: "me" | "bot"; text: string; kind?: "voice" | "photo" | "confirm" | "chart" };

const C: Record<
  Lang,
  {
    kicker: string;
    title: string;
    lead: string;
    intro: string;
    features: Feature[];
    adapt: string;
    cta: string;
    privacy: string;
    demoSubject: string;
    demoBody: string;
    chatName: string;
    chatStatus: string;
    yes: string;
    no: string;
    illustrative: string;
    chat: Msg[];
  }
> = {
  es: {
    kicker: "Producto · Hayaku Asistente",
    title: "Tu asistente personal en WhatsApp",
    lead: "Lleva tus finanzas y tu agenda hablando, como le escribirías a una persona.",
    intro: "Sin apps nuevas ni formularios: solo escríbele, mándale una nota de voz o tómale una foto a un recibo. El asistente lo entiende y se encarga del resto.",
    features: [
      ["Registra gastos e ingresos en lenguaje natural.", "“Taxi 15 mil en efectivo” y listo."],
      ["Lee tus recibos.", "Le tomas una foto a la factura del mercado o al tiquete del parqueadero, y la registra con su total y medio de pago. La foto queda guardada en tu Google Drive."],
      ["Reportes al instante.", "“¿Cuánto gasté en transporte este mes?” o “muéstrame un gráfico por categoría”, y recibes la respuesta con cifras exactas."],
      ["Agenda y recordatorios.", "Agenda reuniones en Google Calendar, invita a otras personas y recibe recordatorios por WhatsApp antes de cada evento."],
      ["Habla y escucha.", "Entiende notas de voz y responde con voz natural."],
      ["Tú tienes el control.", "Antes de guardar o agendar cualquier cosa, te pide confirmación. Tus datos quedan en tus propias cuentas de Google."],
    ],
    adapt: "Se adapta a tu negocio: categorías, medios de pago, reportes y flujos a la medida. También está disponible en Telegram.",
    cta: "Agenda una demo",
    privacy: "Política de privacidad",
    demoSubject: "Demo de Hayaku Asistente",
    demoBody: "Hola, quiero agendar una demo de Hayaku Asistente.\n\nNombre / empresa:\nPara qué lo usaría:\n",
    chatName: "Hayaku Asistente",
    chatStatus: "en línea",
    yes: "Sí, guardar",
    no: "Cancelar",
    illustrative: "Conversación de ejemplo",
    chat: [
      { from: "me", text: "Taxi 15 mil en efectivo" },
      { from: "bot", kind: "confirm", text: "¿Registro este gasto?\n🚕 Transporte · $15.000 · Efectivo" },
      { from: "me", kind: "photo", text: "Recibo del mercado" },
      { from: "bot", text: "🧾 Mercado · $87.400 · Tarjeta débito\nFoto guardada en tu Drive. ¿Lo registro?" },
      { from: "me", kind: "voice", text: "0:04" },
      { from: "bot", kind: "chart", text: "Este mes llevas $186.000 en transporte (12 movimientos)." },
    ],
  },
  en: {
    kicker: "Product · Hayaku Assistant",
    title: "Your personal assistant on WhatsApp",
    lead: "Manage your finances and your calendar just by talking, the way you'd text a person.",
    intro: "No new apps, no forms: just text it, send a voice note or snap a photo of a receipt. The assistant understands and takes care of the rest.",
    features: [
      ["Log expenses and income in plain language.", "“Taxi 15k cash” and you're done."],
      ["Reads your receipts.", "Snap a photo of your grocery bill or parking ticket and it records the total and payment method. The photo is saved to your Google Drive."],
      ["Instant reports.", "“How much did I spend on transport this month?” or “show me a chart by category”, and you get the answer with exact figures."],
      ["Calendar and reminders.", "Schedule meetings in Google Calendar, invite other people and get WhatsApp reminders before each event."],
      ["Talks and listens.", "Understands voice notes and replies with a natural voice."],
      ["You're in control.", "It asks for confirmation before saving or scheduling anything. Your data stays in your own Google accounts."],
    ],
    adapt: "Adapts to your business: custom categories, payment methods, reports and workflows. Also available on Telegram.",
    cta: "Book a demo",
    privacy: "Privacy policy (Spanish)",
    demoSubject: "Hayaku Assistant demo",
    demoBody: "Hi, I'd like to book a demo of Hayaku Assistant.\n\nName / company:\nWhat I'd use it for:\n",
    chatName: "Hayaku Assistant",
    chatStatus: "online",
    yes: "Yes, save",
    no: "Cancel",
    illustrative: "Sample conversation",
    chat: [
      { from: "me", text: "Taxi 15k cash" },
      { from: "bot", kind: "confirm", text: "Log this expense?\n🚕 Transport · $15,000 · Cash" },
      { from: "me", kind: "photo", text: "Grocery receipt" },
      { from: "bot", text: "🧾 Groceries · $87,400 · Debit card\nPhoto saved to your Drive. Log it?" },
      { from: "me", kind: "voice", text: "0:04" },
      { from: "bot", kind: "chart", text: "You've spent $186,000 on transport this month (12 entries)." },
    ],
  },
  zh: {
    kicker: "产品 · Hayaku 助手",
    title: "你在 WhatsApp 上的私人助手",
    lead: "像给人发消息一样，用聊天的方式管理你的财务和日程。",
    intro: "无需安装新应用，也不用填表：直接发文字、发语音，或者拍一张收据。助手能听懂，剩下的交给它。",
    features: [
      ["用自然语言记录收支。", "“打车 1.5 万，现金”，就记好了。"],
      ["读取你的收据。", "拍一张超市小票或停车票，它会记录金额和支付方式。照片会保存到你的 Google Drive。"],
      ["即时报表。", "“这个月交通花了多少？”或“按类别给我一张图”，立即得到精确数字。"],
      ["日程与提醒。", "在 Google Calendar 中安排会议、邀请他人，并在每个活动前通过 WhatsApp 收到提醒。"],
      ["能说也能听。", "听懂语音消息，并用自然的声音回复。"],
      ["一切由你掌控。", "保存或安排任何事项之前，它都会先请你确认。你的数据保存在你自己的 Google 账户中。"],
    ],
    adapt: "可按你的业务定制：类别、支付方式、报表和流程。也支持 Telegram。",
    cta: "预约演示",
    privacy: "隐私政策（西班牙语）",
    demoSubject: "Hayaku 助手演示",
    demoBody: "您好，我想预约 Hayaku 助手的演示。\n\n姓名 / 公司：\n用途：\n",
    chatName: "Hayaku 助手",
    chatStatus: "在线",
    yes: "确认保存",
    no: "取消",
    illustrative: "示例对话",
    chat: [
      { from: "me", text: "打车 1.5 万，现金" },
      { from: "bot", kind: "confirm", text: "记录这笔支出吗？\n🚕 交通 · $15.000 · 现金" },
      { from: "me", kind: "photo", text: "超市小票" },
      { from: "bot", text: "🧾 超市 · $87.400 · 借记卡\n照片已保存到你的 Drive。要记录吗？" },
      { from: "me", kind: "voice", text: "0:04" },
      { from: "bot", kind: "chart", text: "本月交通支出 $186.000（12 笔）。" },
    ],
  },
};

function demoHref(lang: Lang) {
  const t = C[lang];
  return `mailto:${EMAIL}?subject=${encodeURIComponent(t.demoSubject)}&body=${encodeURIComponent(t.demoBody)}`;
}

function Bubble({ m, t }: { m: Msg; t: (typeof C)["es"] }) {
  return (
    <div className={`as-msg as-${m.from}`}>
      {m.kind === "voice" && (
        <span className="as-voice" aria-label="Nota de voz">
          <i>▶</i>
          <b aria-hidden="true">
            {Array.from({ length: 16 }, (_, k) => (
              <u key={k} style={{ height: `${6 + ((k * 7) % 13)}px` }} />
            ))}
          </b>
          <small>{m.text}</small>
        </span>
      )}
      {m.kind === "photo" && (
        <span className="as-photo">
          <span className="as-receipt" aria-hidden="true">
            <u />
            <u />
            <u />
            <u />
            <em />
          </span>
          <small>📷 {m.text}</small>
        </span>
      )}
      {(!m.kind || m.kind === "confirm" || m.kind === "chart") && <span className="as-text">{m.text}</span>}
      {m.kind === "confirm" && (
        <span className="as-btns">
          <span>{t.yes}</span>
          <span>{t.no}</span>
        </span>
      )}
      {m.kind === "chart" && (
        <span className="as-chart" aria-hidden="true">
          {[72, 46, 88, 30, 58].map((h, k) => (
            <u key={k} style={{ height: `${h}%` }} />
          ))}
        </span>
      )}
    </div>
  );
}

export default function AsistenteSection({ lang }: { lang: Lang }) {
  const t = C[lang];
  return (
    <section className="hk-asistente" id="asistente">
      <div className="hk-streaks" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="hk-container hk-as-in">
        <div className="hk-as-copy">
          <div className="hk-eyebrow">{t.kicker}</div>
          <h2>{t.title}</h2>
          <p className="hk-as-lead">{t.lead}</p>
          <p className="hk-as-intro">{t.intro}</p>
          <ul className="hk-as-features">
            {t.features.map(([b, rest]) => (
              <li key={b}>
                <b>{b}</b> {rest}
              </li>
            ))}
          </ul>
          <p className="hk-as-adapt">{t.adapt}</p>
          <div className="hk-as-ctas">
            <a className="hk-btn hk-btn-cyan" href={demoHref(lang)}>
              {t.cta}
            </a>
            <Link href="/privacidad" hrefLang="es" className="hk-as-privacy">
              {t.privacy}
            </Link>
          </div>
        </div>

        <div className="hk-as-phone-wrap">
          <div className="hk-as-phone" role="img" aria-label={t.illustrative}>
            <div className="hk-as-top">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-mark.png" alt="" width={34} height={20} />
              <div>
                <b>{t.chatName}</b>
                <span>{t.chatStatus}</span>
              </div>
            </div>
            <div className="hk-as-log">
              {t.chat.map((m, k) => (
                <Bubble key={k} m={m} t={t} />
              ))}
            </div>
          </div>
          <span className="hk-as-caption">{t.illustrative}</span>
        </div>
      </div>
    </section>
  );
}
