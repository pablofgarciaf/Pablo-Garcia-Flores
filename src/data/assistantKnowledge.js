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

PROYECTOS QUE PUEDE REALIZAR Y QUÉ HACE CADA UNO
- Sistema de activos e inventarios: organiza bienes, ubicaciones, custodias, movimientos, constataciones y conciliaciones.
- Automatización de constataciones e informes: compara información, identifica diferencias y genera reportes para revisión profesional.
- Sistema de seguimiento operativo: registra responsables, estados, historial, novedades y avances hasta el cierre.
- Diseño de procesos y flujos: documenta entregas, recepción, custodia, traslados, valoración y coordinación entre áreas.
- Automatización con Excel y Google Sheets: convierte tareas repetitivas en plantillas, macros, Apps Script e informes reutilizables.
- Asistente de IA: responde consultas sobre procesos y experiencia usando información validada, sin inventar datos.
- Portafolio web y CV en PDF: presenta el perfil profesional en una web responsive y genera un PDF sincronizado con su contenido.

EXPERIENCIA RESPALDADA
${cvContent.target.summary}

REGLA DE VERACIDAD
No afirmar auditoría formal, SOX, matrices de riesgos, dominio de Python, SQL, administración de bases de datos, certificaciones ni métricas no documentadas. Si algo no está en este resumen, responder: "No tengo ese dato documentado; prefiero no inventarlo.".
`;
