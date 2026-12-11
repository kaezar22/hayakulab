import type { Metadata } from "next";
import { Footer, Header } from "@/components/Chrome";

// Política de privacidad de Hayaku Asistente (asistente por WhatsApp).
// Página pública, indexable y solo en español: es la URL que se registra en
// Google Cloud (pantalla de consentimiento OAuth) y en Meta (WhatsApp Business).

export const metadata: Metadata = {
  title: "Política de privacidad – Hayaku Asistente",
  description:
    "Política de privacidad de Hayaku Asistente, el asistente personal por WhatsApp de Hayaku Lab para registrar gastos e ingresos, generar reportes financieros y gestionar la agenda.",
  alternates: { canonical: "/privacidad" },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <>
      <Header lang="es" />
      <main className="hk-legal-page">
        <section className="hk-demo-hero hk-legal-hero">
          <div className="hk-container">
            <div className="hk-eyebrow">Hayaku Lab · Legal</div>
            <h1>Política de privacidad – Hayaku Asistente</h1>
            <p className="hk-lead">Última actualización: 11 de diciembre de 2026</p>
          </div>
        </section>

        <article className="hk-container hk-legal">
          <p>
            Hayaku Asistente es una aplicación desarrollada por Hayaku Lab que funciona como asistente personal por WhatsApp para registrar gastos
            e ingresos, generar reportes financieros y gestionar la agenda. Actualmente es un piloto de uso privado: solo la utiliza su propietario
            y, en demostraciones puntuales, personas autorizadas expresamente por él.
          </p>

          <h2>Qué información usamos</h2>
          <ul>
            <li>Mensajes de texto, notas de voz y fotos de recibos que el usuario envía al asistente por WhatsApp.</li>
            <li>Datos de la hoja de cálculo de Google Sheets del usuario donde se registran sus movimientos.</li>
            <li>Eventos de su Google Calendar, para crearlos, consultarlos, cancelarlos y enviar recordatorios.</li>
            <li>Archivos en una carpeta específica de su Google Drive, donde se guardan las fotos de los recibos.</li>
          </ul>

          <h2>Para qué la usamos</h2>
          <p>
            Únicamente para prestar las funciones que el usuario pide: registrar movimientos, responder consultas sobre sus finanzas, guardar
            recibos y manejar su agenda. No usamos la información para publicidad, no la vendemos y no creamos perfiles.
          </p>

          <h2>Con quién se comparte</h2>
          <p>Solo con los proveedores técnicos necesarios para que el servicio funcione:</p>
          <ul>
            <li>Meta (WhatsApp Business Platform), para enviar y recibir mensajes.</li>
            <li>Google (Sheets, Calendar, Drive, Speech-to-Text y Text-to-Speech).</li>
            <li>DeepSeek, para interpretar los mensajes y leer las fotos de recibos.</li>
          </ul>
          <p>Cada proveedor trata los datos según sus propias políticas.</p>

          <h2>Uso de datos de Google</h2>
          <p>
            El uso que Hayaku Asistente hace de la información recibida de las APIs de Google cumple con la Política de datos de usuario de los
            servicios de API de Google (Google API Services User Data Policy), incluidos los requisitos de uso limitado (Limited Use).
          </p>

          <h2>Conservación y eliminación</h2>
          <p>
            La información financiera y los recibos se guardan en las cuentas de Google del propio usuario, que puede modificarlos o borrarlos en
            cualquier momento. El asistente conserva temporalmente un historial corto de conversación en su servidor para dar contexto a las
            respuestas. El usuario puede revocar el acceso de la aplicación en cualquier momento desde{" "}
            <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">
              https://myaccount.google.com/permissions
            </a>
            .
          </p>

          <h2>Derechos y contacto</h2>
          <p>
            De acuerdo con la Ley 1581 de 2012 de Colombia, puedes conocer, actualizar, rectificar o solicitar la eliminación de tus datos
            escribiendo a <a href="mailto:kaezar2209@gmail.com">kaezar2209@gmail.com</a>.
          </p>
        </article>
      </main>
      <Footer lang="es" />
    </>
  );
}
