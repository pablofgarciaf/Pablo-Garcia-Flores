import { cvContent } from './cvContent';

export const assistantKnowledge = `
${cvContent.candidate.name} es ${cvContent.candidate.degree}, ubicado en ${cvContent.candidate.location}.

HABILIDADES PRINCIPALES
- Gestión de activos fijos, inventarios, custodias y trazabilidad.
- Revisión de contratos, facturas, actas, planillas de obra y documentación de respaldo.
- Diseño y mejora de procesos operativos, flujos, protocolos y sistemas de seguimiento.
- Excel avanzado con VBA y Google Sheets con Apps Script.
- Automatización de constataciones, informes de diferencias, reportes y seguimientos.
- Diseño de prompts y uso de inteligencia artificial con revisión profesional.
- Desarrollo de portafolios web, herramientas internas y PDF vinculados al contenido web.

PROYECTOS QUE PUEDE REALIZAR
- Diseñar o mejorar procesos de activos, inventarios y control documental.
- Crear flujos de entrega, recepción, custodia, traslado y valoración de bienes.
- Automatizar reportes, conciliaciones, seguimientos e informes.
- Construir herramientas web, asistentes de IA y generadores de PDF.
- Organizar información operativa y convertirla en reportes claros para la toma de decisiones.

EXPERIENCIA RESPALDADA
${cvContent.target.summary}

REGLA DE VERACIDAD
No afirmar auditoría formal, SOX, matrices de riesgos, dominio de Python, SQL, administración de bases de datos, certificaciones ni métricas no documentadas. Si algo no está en este resumen, responder: "No tengo ese dato documentado; prefiero no inventarlo.".
`;
