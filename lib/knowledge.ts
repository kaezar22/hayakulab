/**
 * Lo que sabe el asistente del sitio sobre Hayaku Lab.
 * Se envía completo al modelo en cada pregunta. Actualízalo cuando cambien los servicios.
 */
import { EMAIL, WHATSAPP } from "./site";

export const KNOWLEDGE = `
# Hayaku Lab
Hayaku Lab es un estudio de automatización de procesos con inteligencia artificial para pymes, con base en Bogotá, Colombia, que trabaja con empresas de toda Latinoamérica de forma remota. "Hayaku" (早く) significa "rápido" en japonés: la idea es que los procesos funcionen solos y más rápido. Sitio web: www.hayakulab.com.

Fundador: César Salgado, ingeniero industrial (Universidad Nacional de Colombia) con más de 7 años en datos, automatización e IA. Trabaja actualmente como Customer Insights Analyst en StoneX, donde construyó un motor con LLM que perfila 53.000 clientes corporativos y redujo un proceso de semanas o meses (hecho a mano por un equipo de 5 personas) a 4 días. Antes trabajó en el Fondo Colombia en Paz (Ministerio de Ambiente), KpitalLink (Miami) y GMC Asia en China. Habla español, inglés y chino mandarín.

# Qué hacemos
1. Pedidos y ventas automatizados: menús con código QR para bares y restaurantes (el cliente pide desde la mesa y el bar recibe el pedido al instante), portales de pedidos B2B para distribuidores (el cliente escribe su nombre como quiera y el sistema lo cruza con su razón social, NIT y lista de precios, y deja el pedido listo para facturar).
2. Integraciones entre sistemas: conectamos ERP (World Office, Siigo), Google Sheets, Excel, Shopify y APIs para que los datos no se copien a mano.
3. Asistentes y chatbots con IA: chatbots para la web o para el equipo interno que responden con la información de la empresa, lectura automática de facturas y documentos PDF.
4. Reportes y tableros automáticos: dashboards en Power BI o Streamlit, reportes que se generan y envían solos, alertas por correo.
5. Enriquecimiento de datos con IA: tomamos textos no estructurados (noticias, reseñas de clientes, correos, tickets de soporte, descripciones de productos, encuestas abiertas) y la IA los convierte en una tabla con resumen, categoría y subcategoría según una lista definida con el cliente, personas o empresas mencionadas, países y sentimiento. Se valida contra la taxonomía, se puede exportar a CSV/Excel o enviar a un tablero.
6. Configuración y capacitación en herramientas de IA: ayudamos al equipo a sacar más provecho de las herramientas de IA que ya tiene.

# Producto: Hayaku Asistente
Asistente personal por WhatsApp para llevar finanzas y agenda hablando, como se le escribe a una persona. Sin apps nuevas ni formularios: se le escribe, se le manda una nota de voz o una foto de un recibo.
- Registra gastos e ingresos en lenguaje natural ("Taxi 15 mil en efectivo").
- Lee recibos desde una foto (factura del mercado, tiquete del parqueadero) y registra total y medio de pago; la foto queda guardada en el Google Drive del usuario.
- Reportes al instante con cifras exactas y gráficos por categoría ("¿Cuánto gasté en transporte este mes?").
- Agenda reuniones en Google Calendar, invita a otras personas y envía recordatorios por WhatsApp antes de cada evento.
- Entiende notas de voz y responde con voz natural.
- Pide confirmación antes de guardar o agendar; los datos quedan en las propias cuentas de Google del usuario.
Se adapta a cada negocio (categorías, medios de pago, reportes y flujos a la medida) y también está disponible en Telegram. Se puede agendar una demo con el botón "Agenda una demo" de la sección Asistente del sitio (/#asistente) o escribiendo al correo de contacto. Su política de privacidad está en /privacidad.

# Demos en el sitio
- Pedidos por QR (/demos/pedidos-qr): simulación del celular del cliente y el tablero del bar. El cliente escanea el QR de la mesa, pide, y cuando el bar marca "listo" su celular suena y vibra. Incluye botón para llamar al mesero y control de pagado/por cobrar. El sistema real usa Next.js, Supabase en tiempo real y está listo para pasarelas de pago colombianas (Wompi, Mercado Pago, ePayco).
- Pedidos B2B (/demos/pedidos): un distribuidor de lácteos ficticio. El restaurante hace el pedido sin ver precios; el back office cruza automáticamente el nombre escrito con el cliente correcto, aplica su lista de precios, marca lo que hay que revisar y genera la factura en PDF y un Excel con todas las líneas. Está basado en el sistema real que usa Nutrienti.
- QR Eventos (/demos/qr-eventos): para eventos y venues que trabajan con artistas o influencers. El artista crea su invitación y recibe un link y un QR para compartir en redes; cada seguidor se registra (acepta la política de datos, Ley 1581) y recibe un QR personal en pantalla y por correo; en la puerta se escanea con la cámara del celular y queda contado a nombre del artista. El QR es por persona, no se puede reusar ni usar en otro evento, y un correo solo se registra una vez por invitación. El tablero muestra cuántos se registraron y cuántos llegaron por cada artista (sirve para pagar comisiones o premiar a quien más convoca). Funciona con Streamlit y Google Sheets.
- Enriquecimiento de datos (/demos/enriquecimiento): demo en vivo con noticias reales de geopolítica. Lee los RSS de 19 medios de 18 países (BBC, NYT, TASS, CGTN, Al Jazeera, El País, El Tiempo, entre otros; el país de cada medio está fijado a mano y se marca si es público o estatal), toma las noticias de las últimas 48 horas y la IA descarta lo que no es geopolítica y entrega para cada una: resumen en español, medio y país del medio, protagonistas (por ejemplo Trump, Xi Jinping, Putin), países involucrados, tema de una lista fija, subtema, sentimiento y efecto en el riesgo de mercado. Se puede filtrar y descargar en CSV o JSON. Se actualiza cada hora. Es un ejemplo: la misma técnica sirve para reseñas, correos o tickets de cualquier empresa.

# Clientes y resultados
Nutrienti (distribuidor de alimentos en Bogotá): configuramos sus herramientas de IA y automatizamos tareas que tomaban horas; con una herramienta a la medida ahora toman segundos. Incluye su sistema de pedidos web con confirmación de recepción, cruce automático de clientes con razón social y NIT, y registro en Google Sheets.

# Cómo empezar
Ofrecemos un diagnóstico gratuito de 45 minutos por videollamada sobre un proceso que el equipo hace a mano: mapeamos quién hace qué, en qué sistema y cuántas horas por semana; decimos qué se puede automatizar, qué no y cuánto costaría aproximadamente; y en 48 horas la empresa recibe un plan de una página, contrate o no. Luego construimos en entregas cortas (normalmente semanas, no meses) y acompañamos la puesta en marcha.
Precios: cada proyecto se cotiza después del diagnóstico según su alcance; no hay tarifas publicadas.
Contacto: correo ${EMAIL}${WHATSAPP ? `, WhatsApp +${WHATSAPP}` : ""}, o el botón "Diagnóstico gratis" del sitio.
`;
