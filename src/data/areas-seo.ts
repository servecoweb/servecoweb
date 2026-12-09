/**
 * CONTENIDO SEO DE LAS 8 PÁGINAS DE ÁREA (money pages). Plantilla: W - SERVECO/PLAN-SEO-PAGINAS.md § 3.1.
 * Redacción de Eskala (24 sep 2026). **validado: false** hasta que cada área lo revise en Serveco:
 * mientras sea false, el aviso solo se pinta en local (`AVISO_INTERNO`). En producción la página se indexa.
 * Reglas: sin cifras legales sin vigencia, sin promesas, sin honorarios (PLAN-SEO-PAGINAS.md § 4).
 * Mañana: columna `seo` (jsonb) de `service_areas` en Supabase.
 */
export type SeccionSeo = {
  h2: string;
  parrafos: string[];
  /** Lista con título y explicación (servicios, pasos, casos). */
  lista?: { t: string; d: string }[];
  /** La lista anterior, numerada (pasos en orden). */
  numerada?: boolean;
  /** Viñetas sencillas, sin título (se pintan después de la lista). */
  puntos?: string[];
  /** Párrafos que van después de la lista o las viñetas. */
  cierre?: string[];
};

export type AreaSeo = {
  title: string;
  metaDescription: string;
  h1: string;
  lead: string;
  busquedaPrincipal: string;
  secciones: SeccionSeo[];
  faqs: { q: string; a: string }[];
  relacionadas: string[]; // slugs de otras áreas
  /** Opcional: sustituye el título y el texto de la caja de despachos (si no, el genérico). */
  despachos?: { titulo: string; texto: string };
  /** Opcional: sustituye el título y el texto del bloque de contacto final (si no, el genérico). */
  llamada?: { h2: string; texto: string };
  validado: boolean;
};

const DESPACHOS = 'Murcia, Yecla, Jumilla, Lorca, Balsicas y Benidorm';

export const AREAS_SEO: Record<string, AreaSeo> = {
  // ───────────────────────────────────────────────────────────── FISCAL
  fiscal: {
    title: 'Asesoría fiscal en Murcia para empresas y autónomos',
    metaDescription:
      'Asesoría fiscal en Murcia desde 1977: impuesto de sociedades, IVA, IRPF, planificación fiscal y empresa familiar. Seis despachos en la Región y Benidorm.',
    h1: 'Asesoría fiscal en Murcia para empresas y autónomos',
    lead:
      'Llevamos la fiscalidad de pymes, empresas familiares, autónomos y particulares, y la coordinamos con tu contabilidad y su área laboral para que el cierre del año no traiga sorpresas.',
    busquedaPrincipal: 'asesoría fiscal en Murcia',
    secciones: [
      {
        h2: 'Una asesoría fiscal que se anticipa, no solo que presenta',
        parrafos: [
          'Una asesoría fiscal se ocupa de que tu empresa cumpla con Hacienda y, sobre todo, de que pague lo que le corresponde y no más. Eso significa presentar bien y a tiempo cada declaración, pero también anticiparse: revisar antes del cierre qué decisiones tienen efecto fiscal y cuáles conviene tomar este año o el siguiente.',
          'En Serveco la fiscalidad no va sola. El mismo equipo ve tu contabilidad, sus nóminas y sus contratos, y eso evita el problema más habitual de las empresas que reparten la gestión entre varios proveedores: que nadie tenga la foto completa hasta que llega un requerimiento.',
        ],
      },
      {
        h2: 'Servicios de asesoría fiscal para empresas y autónomos',
        parrafos: ['Trabajamos todos los impuestos que afectan a una empresa o a un autónomo a lo largo del año:'],
        lista: [
          { t: 'Impuesto de sociedades', d: 'Cálculo, ajustes y presentación, con revisión previa del resultado para aplicar los incentivos que correspondan.' },
          { t: 'IVA y retenciones', d: 'Declaraciones trimestrales y resúmenes anuales, operaciones intracomunitarias y regímenes especiales.' },
          { t: 'IRPF de autónomos y particulares', d: 'Pagos fraccionados, declaración de la renta y elección del método de estimación más adecuado.' },
          { t: 'Planificación fiscal', d: 'Revisión antes del cierre, reparto de beneficios, retribución de socios y administradores, inversiones.' },
          { t: 'Operaciones societarias', d: 'Constitución, ampliaciones de capital, fusiones, escisiones y transformación de autónomo a sociedad.' },
          { t: 'Empresa familiar, herencias y donaciones', d: 'Relevo generacional y transmisión de la empresa con el menor coste fiscal que permita la ley.' },
          { t: 'No residentes', d: 'Impuesto sobre la renta de no residentes para propietarios extranjeros, en español o en inglés.' },
          { t: 'Inspecciones y requerimientos', d: 'Contestación de requerimientos, comprobaciones e inspecciones de Hacienda, y recursos cuando proceden.' },
        ],
      },
      {
        h2: 'Cuándo conviene revisar la fiscalidad de tu empresa',
        parrafos: [
          'Hay momentos en los que una revisión fiscal suele ahorrar dinero o disgustos: cuando un autónomo empieza a ganar lo suficiente como para plantearse crear una sociedad; antes de una inversión importante o de comprar un inmueble; cuando entra un nuevo socio o un hijo en la empresa familiar; al vender la empresa o parte de ella; y, cada año, unas semanas antes del cierre del ejercicio.',
          'También conviene hacerlo si has recibido un requerimiento de Hacienda o si tu gestoría actual se limita a presentar lo que tú le llevas, sin proponerte nada.',
        ],
      },
      {
        h2: 'Nuestro método de trabajo',
        parrafos: ['Nuestro método es sencillo y se repite con cada cliente:'],
        lista: [
          { t: 'Primera reunión', d: 'En el despacho que te quede más cerca o por videollamada. Nos cuentas tu actividad y cómo se ha gestionado hasta ahora.' },
          { t: 'Revisión de partida', d: 'Analizamos tus últimas declaraciones y detectamos riesgos y oportunidades.' },
          { t: 'Propuesta', d: 'Te proponemos una iguala para la gestión del año o un trabajo concreto, con el alcance por escrito.' },
          { t: 'Seguimiento', d: 'Un interlocutor fijo, calendario fiscal compartido y una revisión antes de cada cierre.' },
        ],
      },
      {
        h2: 'Por qué elegir Serveco como asesor fiscal en Murcia',
        parrafos: [
          'Llevamos desde 1977 asesorando a empresas de la Región de Murcia. Somos más de setenta profesionales, entre economistas, abogados, ingenieros y técnicos, y trabajamos coordinados sobre el mismo expediente: si una decisión fiscal afecta a sus nóminas o a sus contratos, lo vemos a la vez.',
          `Tenemos despachos en ${DESPACHOS}, así que puede tratar con nosotros en persona sin desplazarse a la capital. Y contamos con herramientas propias de análisis financiero (los sistemas A.D.) que nos permiten planificar con los números reales de tu empresa, mes a mes.`,
        ],
      },
    ],
    faqs: [
      { q: '¿Qué diferencia hay entre una gestoría y una asesoría fiscal?', a: 'Una gestoría se centra en tramitar y presentar declaraciones. Una asesoría fiscal, además, analiza tu situación, te propone cómo organizarse para pagar lo justo y te defiende ante Hacienda si hay una comprobación o una inspección.' },
      { q: '¿Cuándo compensa pasar de autónomo a sociedad limitada?', a: 'Depende de su beneficio, de si va a reinvertir en el negocio y de tu situación personal. En general, a partir de cierto nivel de beneficio la sociedad empieza a ser interesante, pero hay que hacer los números con tu caso concreto antes de decidir.' },
      { q: '¿Podéis llevar la fiscalidad si ya tengo otra gestoría para la contabilidad?', a: 'Sí, aunque te recomendamos que la fiscalidad y la contabilidad las lleve el mismo equipo: los impuestos salen de la contabilidad y, si están separados, los errores de una parte se trasladan a la otra.' },
      { q: '¿Qué hago si recibo un requerimiento de Hacienda?', a: 'No lo deje pasar: los requerimientos tienen plazo. Tráiganoslo cuanto antes; revisamos qué pide, preparamos la documentación y contestamos en tu nombre.' },
      { q: '¿Atienden a particulares o solo a empresas?', a: 'Atendemos a ambos: declaraciones de la renta, herencias, donaciones, compraventas de inmuebles y fiscalidad de no residentes, además de la de empresas y autónomos.' },
      { q: '¿Tengo que ir al despacho de Murcia?', a: `No. Puedes elegir cualquiera de nuestros despachos (${DESPACHOS}) o trabajar con nosotros a distancia; tu expediente es el mismo en todos.` },
    ],
    relacionadas: ['contable', 'laboral', 'financiero', 'idi-patent-box'],
    validado: false,
  },

  // ───────────────────────────────────────────────────────────── LABORAL
  laboral: {
    title: 'Asesoría laboral en Murcia: nóminas, contratos y despidos',
    metaDescription:
      'Asesoría laboral en Murcia para empresas: nóminas, seguros sociales, contratos, despidos e inspecciones de trabajo. Serveco, desde 1977, con seis despachos.',
    h1: 'Asesoría laboral en Murcia para empresas',
    lead:
      'Gestionamos el día a día laboral de tu plantilla (nóminas, altas, contratos) y te acompañamos en los momentos delicados: un despido, una inspección de trabajo o un cambio en la organización.',
    busquedaPrincipal: 'asesoría laboral en Murcia',
    secciones: [
      {
        h2: 'Una asesoría laboral que va más allá de las nóminas',
        parrafos: [
          'Una asesoría laboral se encarga de todo lo que tiene que ver con las personas que trabajan en tu empresa: que cobren bien y a tiempo, que estén dadas de alta con el contrato adecuado, que se cotice lo que corresponde y que la empresa cumpla con obligaciones como el registro de jornada o los calendarios laborales.',
          'Pero su valor real está en lo que evita: un contrato mal elegido, un despido mal planteado o una inspección sin preparar pueden costar mucho más que la gestión de todo un año.',
        ],
      },
      {
        h2: 'Servicios de asesoría laboral para empresas',
        parrafos: ['Nos ocupamos de toda la gestión laboral de tu empresa:'],
        lista: [
          { t: 'Nóminas y seguros sociales', d: 'Cálculo mensual de nóminas, liquidación de cotizaciones y retenciones.' },
          { t: 'Contratación', d: 'Elección del tipo de contrato, altas, bajas y variaciones, y comunicación de contratos.' },
          { t: 'Convenios colectivos', d: 'Aplicación del convenio de tu sector: tablas salariales, pluses, jornada y vacaciones.' },
          { t: 'Despidos y extinciones', d: 'Cartas de despido, finiquitos, cálculo de indemnizaciones y conciliaciones.' },
          { t: 'Inspecciones de trabajo', d: 'Preparación de la documentación y asistencia a la empresa durante la inspección.' },
          { t: 'Organización del trabajo', d: 'Registro de jornada, calendarios, turnos, teletrabajo y modificaciones de condiciones.' },
          { t: 'Trabajadores extranjeros', d: 'Contratación de personas de fuera de la Unión Europea y sus autorizaciones.' },
        ],
      },
      {
        h2: 'Cuándo necesita apoyo laboral especializado',
        parrafos: [
          'Cuando va a contratar a su primer trabajador; cuando la plantilla crece y el convenio empieza a pesar; en temporadas con muchas altas y bajas, como la agricultura, la hostelería o el comercio; cuando tiene que despedir o reorganizar la empresa; y, por supuesto, cuando llega una citación de la Inspección de Trabajo.',
          'También es buen momento si tu empresa ha cambiado de actividad o de convenio, o si nunca ha revisado si los contratos que usa son los que te convienen.',
        ],
      },
      {
        h2: 'Así llevamos la gestión laboral de tu empresa',
        parrafos: ['Nuestro objetivo es que no tengas que pensar en la gestión laboral salvo cuando hay que decidir algo:'],
        lista: [
          { t: 'Toma de datos', d: 'Revisamos tu plantilla, contratos y convenio aplicable.' },
          { t: 'Calendario mensual', d: 'Recibimos las incidencias del mes y te devolvemos nóminas y seguros sociales en plazo.' },
          { t: 'Consulta directa', d: 'Antes de contratar, sancionar o despedir, nos consulta y te decimos cómo hacerlo bien.' },
          { t: 'Coordinación', d: 'Las nóminas se trasladan a tu contabilidad y a tu fiscalidad sin que tenga que hacer nada.' },
        ],
      },
      {
        h2: 'Por qué elegir Serveco como asesoría laboral en Murcia',
        parrafos: [
          'En la misma firma están los abogados que te defienden si un despido acaba en el juzgado, los economistas que ven el coste real de tu plantilla y el área de formación que puede usar el crédito de formación de tu empresa. No tendrás que explicar tu caso tres veces.',
          `Llevamos desde 1977 trabajando con empresas de sectores muy distintos de la Región, y tenemos despachos en ${DESPACHOS}.`,
        ],
      },
    ],
    faqs: [
      { q: '¿Qué contrato me conviene para un trabajador de temporada?', a: 'Depende de si la necesidad se repite cada año o es puntual. Para actividades que se repiten por temporadas suele encajar el contrato fijo discontinuo; para necesidades puntuales, otras modalidades. Lo revisamos con tu caso antes de contratar.' },
      { q: '¿Qué pasa si no llevo el registro de jornada?', a: 'El registro de jornada es obligatorio y es de lo primero que se revisa en una inspección. Te ayudamos a implantar un sistema sencillo que cumpla y que sea fácil de llevar en tu empresa.' },
      { q: '¿Cómo se calcula la indemnización por despido?', a: 'Depende del tipo de despido, de la antigüedad y del salario del trabajador, y de si el despido se reconoce o se declara improcedente. Antes de despedir, conviene calcularlo y preparar bien la carta.' },
      { q: '¿Qué hago si recibo una citación de la Inspección de Trabajo?', a: 'Avísanos en cuanto la reciba. Revisamos qué documentación pide, la preparamos contigo y te acompañamos durante el proceso.' },
      { q: '¿Podéis llevar las nóminas si tengo muy pocos trabajadores?', a: 'Sí. Trabajamos con empresas de todos los tamaños, desde autónomos con su primer empleado hasta plantillas grandes.' },
      { q: '¿Gestionan la contratación de trabajadores extranjeros?', a: 'Sí, incluidas las personas de fuera de la Unión Europea, coordinándolo con nuestra área jurídica cuando hace falta tramitar autorizaciones.' },
    ],
    relacionadas: ['juridico', 'formacion', 'fiscal', 'contable'],
    validado: false,
  },

  // ───────────────────────────────────────────────────────────── JURÍDICO
  // Texto aprobado por Serveco (Word «Textos del área jurídica», apartados 0 a 10, dic. 2026).
  // Va de USTED por decisión de Serveco, aunque el resto de la web en español vaya de tú: no pasarlo a tú.
  // Cualquier cambio de redacción, con el visto bueno del área jurídica.
  juridico: {
    title: 'Abogados de empresa en Murcia | Asesoría jurídica | Serveco',
    metaDescription:
      'Abogados de empresa en Murcia: societario, contratos, fusiones y adquisiciones, juicios civiles y mercantiles, coordinados con su asesor fiscal. Pida cita.',
    h1: 'Abogados y asesoría jurídica para empresas en Murcia',
    lead:
      'Asesoramos a empresas, autónomos y familias empresarias en derecho mercantil y civil: le ayudamos a evitar conflictos y, si llegan, le defendemos. Todo, coordinado con su asesoría fiscal y laboral.',
    // Fija también el H2 de las preguntas frecuentes («Preguntas frecuentes sobre …»): no cambiar sin revisarlo.
    busquedaPrincipal: 'asesoría jurídica para empresas en Murcia',
    secciones: [
      {
        h2: 'Prevenir un conflicto cuesta menos que resolverlo',
        parrafos: [
          'Un caso habitual: dos socios crean una sociedad limitada al 50 %, con estatutos de modelo y sin pacto de socios. Diez años después, uno quiere jubilarse y pide por sus participaciones lo que vale el negocio; el otro solo ofrece su valor contable.',
          'Como nada está previsto, la junta se bloquea, las cuentas dejan de aprobarse y el desacuerdo acaba en una demanda de disolución: años de pleito para liquidar una empresa rentable. Un pacto firmado al principio habría fijado cómo valorar las participaciones, quién tiene preferencia para comprarlas y cómo desbloquear la junta.',
          'Nuestra área jurídica trabaja en esa prevención, con contratos, estatutos y pactos pensados para su empresa. Y cuando el conflicto ya existe, le defendemos.',
        ],
      },
      {
        h2: 'Servicios jurídicos para empresas en Murcia',
        parrafos: [
          'Acompañamos a la empresa en todas sus etapas: desde su constitución y su actividad diaria hasta el relevo generacional o, si llega el caso, una situación de insolvencia.',
        ],
        lista: [
          { t: 'Mercantil y societario', d: 'Constituimos sociedades y redactamos estatutos y pactos de socios a medida. Le acompañamos en juntas, cambios de administradores, ampliaciones de capital, entrada y salida de socios, fusiones y compraventa de empresas. También asesoramos a los administradores sobre sus deberes y les defendemos si se les reclama responsabilidad personal.' },
          { t: 'Contratos', d: 'Redactamos, revisamos y negociamos los contratos de su actividad: con clientes, proveedores, agentes y distribuidores, de confidencialidad y condiciones generales de contratación. También los arrendamientos de locales, naves y oficinas, desde la firma hasta la renovación, la actualización de la renta o la resolución del contrato.' },
          { t: 'Reclamación de deudas e insolvencias', d: 'Reclamamos facturas impagadas, primero con un requerimiento y una negociación con el deudor y, si es necesario, por la vía judicial. Cuando el problema es la insolvencia, propia o de un cliente, le asesoramos en el concurso de acreedores, en los planes de reestructuración y en la segunda oportunidad para autónomos y particulares.' },
          { t: 'Empresa familiar', d: 'Redactamos el protocolo familiar y los pactos entre los miembros de la familia: quién puede trabajar en la empresa, cómo se toman las decisiones y qué ocurre con las participaciones. Organizamos el relevo generacional junto con el área fiscal, para tener en cuenta su coste desde el principio.' },
          { t: 'Procedimientos judiciales', d: 'Cuando no hay acuerdo posible, le representamos y defendemos en procedimientos civiles y mercantiles: reclamaciones de cantidad, incumplimientos de contrato, conflictos entre socios, impugnación de acuerdos sociales y desahucios de locales y naves.' },
          { t: 'Civil', d: 'Testamentos, herencias y particiones, incluidas las que tienen empresas, fincas o inmuebles. Compraventas de inmuebles y de cualquier otro bien, arrendamientos y demás asuntos civiles de empresarios y particulares, también de no residentes con bienes en España.' },
        ],
      },
      {
        h2: 'Cuándo conviene consultar con un abogado',
        parrafos: ['Hay momentos en los que una consulta a tiempo cambia el resultado. Le recomendamos hablar con nosotros:'],
        puntos: [
          'Antes de firmar un contrato, sobre todo si las condiciones las ha redactado la otra parte.',
          'Al crear una sociedad con otros socios, o cuando alguno quiere entrar o salir.',
          'Cuando hay desacuerdos entre socios o la junta no consigue tomar decisiones.',
          'Si un cliente deja de pagar: cuanto antes se reclama, más opciones hay de cobrar.',
          'Si la empresa tiene pérdidas importantes o empieza a retrasarse en sus pagos, porque la ley fija plazos al administrador para actuar.',
          'Cuando recibe una demanda, un burofax o un requerimiento: los plazos para responder suelen ser cortos.',
          'Al preparar el relevo en la empresa o una herencia con negocio, fincas o inmuebles.',
        ],
        cierre: ['Cuanto antes se consulta, existe un mayor rango de opciones para alcanzar la solución.'],
      },
      {
        h2: 'Nuestra forma de trabajar',
        parrafos: ['Cuatro pasos para que sepa en todo momento en qué punto está su asunto:'],
        numerada: true,
        lista: [
          { t: 'Análisis del caso', d: 'Revisamos la documentación y le explicamos con claridad sus opciones, los riesgos y los plazos que corren.' },
          { t: 'Propuesta', d: 'Antes de empezar, le indicamos cómo actuaríamos, el alcance del trabajo y su presupuesto, suplidos incluidos.' },
          { t: 'Negociación primero', d: 'Intentamos un acuerdo antes de ir a juicio, un paso que la LO 1/2025 exige desde abril de 2025 en la mayoría de asuntos civiles y mercantiles.' },
          { t: 'Defensa', d: 'Si no hay acuerdo, le representamos y defendemos en el procedimiento, y le informamos de cada paso.' },
        ],
      },
      {
        h2: 'Abogados que trabajan con su asesor fiscal y laboral',
        parrafos: [
          'Casi ningún problema legal de una empresa es solo legal. La salida de un socio tiene efectos fiscales; un despido tiene una parte laboral y otra judicial; una reclamación de deuda afecta a su contabilidad, y una herencia con empresa exige planificar los impuestos.',
          'En Serveco, los abogados trabajan con los economistas y los laboralistas sobre el mismo expediente. Usted cuenta su asunto una sola vez y recibe una respuesta que tiene en cuenta todas sus consecuencias.',
          'Desde 1977, con despachos en Murcia, Yecla, Jumilla, Lorca, Balsicas, Benidorm y Madrid.',
        ],
      },
      {
        // Equipo del área: nombres y titulaciones como en /es/la-firma/equipo (Supabase). Si cambia el equipo en el panel, actualizar aquí.
        h2: 'Quién le atiende',
        parrafos: ['El área jurídica la forman abogados y juristas que trabajan desde nuestros despachos y en coordinación con el resto de la firma.'],
        lista: [
          { t: 'Francisco Liaño López', d: 'Abogado y licenciado en Ciencias Económicas y Empresariales. Especialidades: mercantil y civil.' },
          { t: 'Salvador Manzano Valverde', d: 'Abogado. Especialidades: civil, extranjería e inmobiliario.' },
          { t: 'Manuel López Nicolás', d: 'Abogado. Especialidades: laboral y civil.' },
          { t: 'Rafael Latorre Coy', d: 'Economista y graduado en Derecho. Especialidades: mercantil y civil.' },
          { t: 'Carmen María Martínez Escobar', d: 'Graduada en Derecho (bilingüe). Especialidades: civil, extranjería e inmobiliario.' },
        ],
      },
    ],
    faqs: [
      { q: '¿Qué debe incluir un pacto de socios?', a: 'Normalmente regula cómo se toman las decisiones importantes, qué ocurre si un socio quiere vender o salir, cómo se valoran sus participaciones y cómo se resuelven los bloqueos en la junta. También puede fijar compromisos de permanencia o de no competencia. Cada empresa necesita el suyo: un modelo genérico suele dejar fuera justo el problema que acabará surgiendo.' },
      { q: '¿Cómo reclamo una factura que un cliente no me paga?', a: 'Lo habitual es empezar con un requerimiento formal de pago y una negociación con el deudor. Si no paga, existen procedimientos judiciales pensados para reclamar deudas, como el monitorio. Revisamos su documentación (facturas, albaranes, correos) y le indicamos qué vía encaja mejor según el importe y el deudor.' },
      { q: '¿Pueden revisar un contrato antes de firmarlo?', a: 'Sí, y es de lo más rentable que puede hacer. Revisamos las cláusulas que más conflictos generan (precio y pagos, plazos, penalizaciones, responsabilidad, duración y salida) y le proponemos los cambios que conviene negociar. Revisar un contrato antes de firmarlo cuesta mucho menos que resolver un conflicto después.' },
      { q: '¿Llevan también asuntos de particulares?', a: 'Sí. Además de empresas, atendemos herencias y testamentos, compraventas, arrendamientos y otros asuntos civiles de particulares, especialmente de empresarios y familias que ya trabajan con nosotros. También asesoramos a no residentes con bienes en España, con atención en inglés.' },
      { q: '¿Qué es un protocolo familiar?', a: 'Es un acuerdo entre los miembros de una familia empresaria que regula cómo se relacionan familia, propiedad y empresa: quién puede trabajar en ella y en qué condiciones, cómo se hace el relevo, qué ocurre con las participaciones y cómo se resuelven los desacuerdos. Lo coordinamos con la planificación fiscal de la sucesión.' },
      { q: '¿Es obligatorio intentar un acuerdo antes de demandar?', a: 'En la mayoría de los asuntos civiles y mercantiles, sí. Desde el 3 de abril de 2025, la Ley Orgánica 1/2025 exige acreditar que se ha intentado una solución extrajudicial antes de presentar la demanda, por ejemplo mediante una negociación entre abogados o una mediación. Si no se cumple, la demanda puede no admitirse. Le indicamos qué vía conviene en su caso.' },
      { q: '¿Cómo se presupuesta un asunto?', a: 'Tras una primera revisión de la documentación, le explicamos cómo actuaríamos y le damos un presupuesto con el alcance del trabajo antes de empezar. Para empresas que necesitan asesoramiento continuo, ofrecemos también una cuota periódica.' },
      { q: '¿Qué pasa si un socio quiere salir de la sociedad?', a: 'Depende de lo que digan los estatutos y el pacto de socios. Si regulan la salida, se sigue lo pactado: cómo se valoran las participaciones y quién tiene preferencia para comprarlas. Si no dicen nada, el socio solo puede separarse en los casos que prevé la ley, y lo habitual es negociar la venta de sus participaciones. Le ayudamos en esa negociación y en sus efectos fiscales.' },
    ],
    despachos: {
      titulo: '¿Dónde le atendemos?',
      texto: 'El área jurídica le atiende desde todos nuestros despachos y también por videollamada:',
    },
    llamada: {
      h2: 'Consulte con el área jurídica',
      texto: 'Cuéntenos qué necesita y desde qué despacho prefiere que le atendamos. Le responderá el área que corresponda.',
    },
    relacionadas: ['fiscal', 'laboral', 'contable', 'financiero'],
    validado: true,
  },

  // ───────────────────────────────────────────────────────────── CONTABLE
  contable: {
    title: 'Asesoría contable en Murcia: contabilidad y cuentas anuales',
    metaDescription:
      'Asesoría contable en Murcia: contabilidad al día, cuentas anuales, libros oficiales y cierre del ejercicio para pymes y autónomos. Serveco, desde 1977.',
    h1: 'Asesoría contable en Murcia para pymes y autónomos',
    lead:
      'Llevamos tu contabilidad al día para que sepa cómo va tu empresa durante el año, no solo al cierre. Y preparamos y depositamos sus cuentas anuales en plazo.',
    busquedaPrincipal: 'asesoría contable en Murcia',
    secciones: [
      {
        h2: 'Una contabilidad al día para decidir, no solo para cumplir',
        parrafos: [
          'La contabilidad es una obligación, pero también la mejor herramienta para dirigir una empresa. Si está al día, sabe en cada momento si gana o pierde dinero, qué clientes le deben y cuánta caja tendrá dentro de tres meses. Si se hace solo para cumplir, a final de año, esa información llega tarde.',
          'Además, de la contabilidad salen los impuestos: una contabilidad descuidada acaba en declaraciones mal hechas.',
        ],
      },
      {
        h2: 'Servicios de contabilidad para pymes y autónomos',
        parrafos: ['Nos encargamos de toda la contabilidad de tu empresa:'],
        lista: [
          { t: 'Contabilidad periódica', d: 'Registro de facturas, bancos y demás operaciones con la periodicidad que necesite.' },
          { t: 'Informes de situación', d: 'Balance y cuenta de resultados durante el año para que pueda tomar decisiones.' },
          { t: 'Cierre del ejercicio', d: 'Ajustes, amortizaciones y revisión final antes de calcular el impuesto de sociedades.' },
          { t: 'Cuentas anuales', d: 'Preparación y depósito en el Registro Mercantil.' },
          { t: 'Libros oficiales', d: 'Legalización de los libros obligatorios de la empresa.' },
          { t: 'Contabilidad de autónomos', d: 'Libros registro de ingresos, gastos y bienes de inversión.' },
        ],
      },
      {
        h2: 'Señales de que tu contabilidad necesita otro enfoque',
        parrafos: [
          'Si solo ve tu contabilidad cuando le llaman para firmar las cuentas anuales; si no sabe cuánto ha ganado este año hasta que se presenta el impuesto de sociedades; si le han llegado sanciones por presentar las cuentas tarde; o si tu empresa ha crecido y necesita información para decidir, no solo para cumplir.',
        ],
      },
      {
        h2: 'Cómo llevamos tu contabilidad',
        parrafos: [],
        lista: [
          { t: 'Envío de documentación', d: 'Nos haces llegar tus facturas y extractos de la forma que te resulte más cómoda.' },
          { t: 'Registro y conciliación', d: 'Contabilizamos y cuadramos bancos, clientes y proveedores.' },
          { t: 'Información periódica', d: 'Te enviamos la situación de tu empresa y se la explicamos.' },
          { t: 'Cierre coordinado', d: 'El cierre contable y el fiscal los hace el mismo equipo.' },
        ],
      },
      {
        h2: 'Información para dirigir la empresa, no solo para cumplir',
        parrafos: [
          'Nuestros sistemas propios de análisis (A.D.I, A.D.P y A.D.A) convierten tu contabilidad en información para decidir: evolución mes a mes, presupuestos y análisis de costes. Es la diferencia entre saber qué pasó el año pasado y saber qué está pasando ahora.',
          `Desde 1977, con despachos en ${DESPACHOS}.`,
        ],
      },
    ],
    faqs: [
      { q: '¿Estoy obligado a depositar las cuentas anuales?', a: 'Las sociedades mercantiles tienen que aprobar sus cuentas anuales y depositarlas en el Registro Mercantil dentro de los plazos que marca la ley. Nosotros las preparamos y nos ocupamos del depósito.' },
      { q: '¿Qué pasa si presento las cuentas anuales tarde?', a: 'No depositarlas en plazo puede impedir inscribir otros actos en el Registro Mercantil y dar lugar a sanciones. Si está en esa situación, te ayudamos a regularizarla.' },
      { q: '¿Un autónomo tiene que llevar contabilidad?', a: 'Depende de tu actividad y de su régimen de tributación. En muchos casos basta con los libros registro de ingresos y gastos. Te decimos qué le corresponde en tu caso.' },
      { q: '¿Cada cuánto tiempo tengo que enviar la documentación?', a: 'Lo acordamos contigo: mensual o trimestralmente, según el volumen de tu empresa y la información que quiera recibir.' },
      { q: '¿Podéis llevar la contabilidad de una empresa que viene de otra gestoría?', a: 'Sí. Revisamos la contabilidad que recibimos, detectamos si hay algo que corregir y continuamos desde ahí.' },
    ],
    relacionadas: ['fiscal', 'financiero', 'auditoria', 'laboral'],
    validado: false,
  },

  // ───────────────────────────────────────────────────────────── FINANCIERO
  financiero: {
    title: 'Asesor financiero para empresas en Murcia | Serveco',
    metaDescription:
      'Asesor financiero para empresas y pymes en Murcia: financiación bancaria, planes de viabilidad, presupuestos y sistemas A.D. de Serveco.',
    h1: 'Asesoramiento financiero para empresas en Murcia',
    lead:
      'Analizamos la salud financiera de tu empresa con nuestros propios sistemas A.D. y te ayudamos a conseguir financiación, preparar presupuestos y decidir inversiones con números reales.',
    busquedaPrincipal: 'asesoramiento financiero para empresas',
    secciones: [
      {
        h2: 'Asesoramiento financiero pensado para pymes',
        parrafos: [
          'El asesoramiento financiero te ayuda a responder preguntas que la contabilidad sola no responde: ¿puedo permitirme esta inversión?, ¿qué clientes o productos me hacen ganar dinero?, ¿cuánta caja necesitaré el año que viene?, ¿con qué financiación me conviene crecer?',
          'Para eso usamos la información de tu contabilidad, pero la trabajamos de otra manera: mes a mes, por centros de coste y proyectando el futuro.',
        ],
      },
      {
        h2: 'Los sistemas A.D.: análisis financiero propio de Serveco',
        parrafos: ['Son tres herramientas de análisis desarrolladas por Serveco para sus clientes:'],
        lista: [
          { t: 'A.D.I · Análisis Dinámico Intermensual', d: 'Diagnóstico de la situación de la empresa mes a mes, para detectar desviaciones a tiempo.' },
          { t: 'A.D.P · Análisis Dinámico Presupuestario', d: 'Proyecciones a uno o varios años para decidir inversiones y financiación.' },
          { t: 'A.D.A · Análisis Dinámico Analítico', d: 'Costes, precios de venta, existencias y márgenes por producto o actividad.' },
        ],
      },
      {
        h2: 'Financiación, viabilidad y presupuestos',
        parrafos: [],
        lista: [
          { t: 'Financiación bancaria', d: 'Preparación de la información que piden las entidades y apoyo en la negociación.' },
          { t: 'Planes de viabilidad', d: 'Para nuevos proyectos, ampliaciones o empresas que atraviesan dificultades.' },
          { t: 'Subvenciones y ayudas', d: 'Búsqueda y tramitación, con nuestro buscador propio de convocatorias.' },
          { t: 'Presupuestos y cuadro de mando', d: 'Objetivos anuales y seguimiento de los indicadores clave de su negocio.' },
          { t: 'Valoración de empresas', d: 'Para compraventas, entrada o salida de socios y relevo generacional.' },
        ],
      },
      {
        h2: 'Cuándo conviene un análisis financiero',
        parrafos: [
          'Antes de pedir un préstamo o renovar sus líneas de crédito; antes de una inversión importante; cuando las ventas crecen pero la caja no; si no sabe qué parte de tu actividad es rentable; y cuando la empresa pasa por un momento difícil y hay que tomar decisiones rápido.',
        ],
      },
      {
        h2: 'Su análisis financiero, con los datos que ya llevamos',
        parrafos: [
          'El análisis financiero se apoya en tu contabilidad y en tu fiscalidad, que ya llevamos nosotros: no hay que empezar de cero ni pedirle la información dos veces. Y nuestras herramientas son propias, pensadas para pymes, no hojas de cálculo genéricas.',
          `Desde 1977, con despachos en ${DESPACHOS}.`,
        ],
      },
    ],
    faqs: [
      { q: '¿Qué información pide un banco para conceder financiación a una empresa?', a: 'Normalmente las cuentas de los últimos ejercicios, la situación actual y una previsión de cómo se devolverá el préstamo. Te ayudamos a prepararla de forma ordenada y creíble.' },
      { q: '¿Qué es un plan de viabilidad?', a: 'Es un estudio que demuestra, con números, que un proyecto o una empresa puede funcionar y devolver lo que necesita invertir. Lo piden bancos, inversores y muchas convocatorias de ayudas.' },
      { q: '¿Cómo sé qué productos o clientes son rentables?', a: 'Con un análisis de costes por producto, cliente o actividad. Es justo lo que hace nuestro sistema A.D.A.' },
      { q: '¿Me ayudan a encontrar subvenciones?', a: 'Sí. Tenemos un buscador de subvenciones y te ayudamos a preparar y tramitar las que encajan con tu empresa.' },
      { q: '¿Sirve para empresas pequeñas?', a: 'Sí. Nuestros sistemas están pensados para pymes: la información se adapta al tamaño y a las necesidades de cada empresa.' },
    ],
    relacionadas: ['contable', 'fiscal', 'idi-patent-box', 'auditoria'],
    validado: false,
  },

  // ───────────────────────────────────────────────────────────── AUDITORÍA
  auditoria: {
    title: 'Auditoría de cuentas en Murcia | Serveco Asesores',
    metaDescription:
      'Auditoría de cuentas anuales en Murcia para empresas obligadas y voluntarias, e informes de revisión. Serveco, desde 1977, despachos en la Región.',
    h1: 'Auditoría de cuentas en Murcia',
    lead:
      'Auditamos las cuentas anuales de empresas obligadas a ello y de las que deciden hacerlo de forma voluntaria, y emitimos otros informes de revisión que le pueden pedir bancos, socios o administraciones.',
    busquedaPrincipal: 'auditoría de cuentas en Murcia',
    secciones: [
      {
        h2: 'Auditoría de cuentas: confianza para socios, bancos y administraciones',
        parrafos: [
          'Una auditoría de cuentas es la revisión, por parte de un auditor independiente, de las cuentas anuales de una empresa para opinar si reflejan fielmente tu situación. El resultado es un informe que da confianza a socios, bancos, clientes y administraciones.',
        ],
      },
      {
        h2: 'Empresas obligadas a auditar sus cuentas',
        parrafos: [
          'La ley obliga a auditar a las sociedades que superan determinados límites de tamaño (activo, cifra de negocios y número de trabajadores) durante dos ejercicios seguidos, y a otras entidades por tu actividad o porque reciben determinadas ayudas públicas. También puede exigirla un socio minoritario en ciertos casos.',
          'Si no sabe si tu empresa está obligada, lo revisamos con sus cuentas.',
        ],
      },
      {
        h2: 'Trabajos de auditoría y revisión',
        parrafos: [],
        lista: [
          { t: 'Auditoría obligatoria de cuentas anuales', d: 'Para sociedades que superan los límites legales.' },
          { t: 'Auditoría voluntaria', d: 'Para dar confianza a bancos, inversores o socios, o para preparar una operación.' },
          { t: 'Informes de revisión', d: 'Trabajos de revisión y procedimientos acordados que le piden terceros.' },
          { t: 'Auditoría de subvenciones', d: 'Justificación de ayudas públicas cuando la convocatoria lo exige.' },
        ],
      },
      {
        h2: 'El proceso de auditoría, paso a paso',
        parrafos: [],
        lista: [
          { t: 'Planificación', d: 'Conocemos tu empresa y planificamos el trabajo con tiempo.' },
          { t: 'Revisión', d: 'Comprobamos las cuentas y sus soportes, con la mínima interrupción de tu actividad.' },
          { t: 'Comunicación', d: 'Te comentamos lo que encontramos antes de emitir el informe.' },
          { t: 'Informe', d: 'Emitimos el informe de auditoría en plazo para la aprobación y el depósito de las cuentas.' },
        ],
      },
    ],
    faqs: [
      { q: '¿Cómo sé si mi empresa está obligada a auditarse?', a: 'Depende de su tamaño durante dos ejercicios consecutivos y de otras circunstancias, como recibir ciertas subvenciones. Lo revisamos con sus cuentas anuales.' },
      { q: '¿Puede el mismo despacho llevar mi contabilidad y auditarme?', a: 'No: la normativa exige independencia entre quien prepara las cuentas y quien las audita. Por eso organizamos cada encargo respetando esas incompatibilidades.' },
      { q: '¿Para qué sirve una auditoría voluntaria?', a: 'Para dar confianza sobre sus cuentas a bancos, inversores, socios o compradores, por ejemplo antes de pedir financiación o de vender la empresa.' },
      { q: '¿Cuándo hay que empezar la auditoría?', a: 'Conviene planificarla antes del cierre del ejercicio para que el informe esté listo cuando la junta tenga que aprobar las cuentas.' },
    ],
    relacionadas: ['contable', 'financiero', 'fiscal'],
    validado: false,
  },

  // ───────────────────────────────────────────────────────────── I+D+i
  'idi-patent-box': {
    title: 'Deducción por I+D+i y Patent Box | Serveco Asesores',
    metaDescription:
      'Deducción por I+D+i y Patent Box para empresas: análisis de proyectos, documentación e informe motivado. Serveco, asesoría de empresas desde 1977.',
    h1: 'Deducción por I+D+i y Patent Box para empresas',
    lead:
      'Muchas empresas innovan sin saber que pueden aplicar deducciones fiscales por ello. Analizamos sus proyectos, te decimos cuáles encajan y preparamos la documentación para aplicarlas con seguridad.',
    busquedaPrincipal: 'deducción por I+D+i',
    secciones: [
      {
        h2: 'La deducción por I+D+i en el impuesto de sociedades',
        parrafos: [
          'La deducción por I+D+i es un incentivo del impuesto de sociedades que permite reducir la cuota a las empresas que invierten en investigación y desarrollo o en innovación tecnológica. No hace falta ser una gran empresa ni tener un laboratorio: nuevos productos, mejoras de procesos o desarrollos de software pueden encajar si cumplen los requisitos.',
        ],
      },
      {
        h2: 'Patent Box: menos impuestos por sus activos intangibles',
        parrafos: [
          'El Patent Box es un régimen fiscal que reduce la tributación de las rentas que obtiene una empresa por ceder o explotar determinados activos intangibles, como patentes o software protegido. Puede ser muy interesante para empresas que han desarrollado tecnología propia.',
        ],
      },
      {
        h2: 'Proyectos que pueden aplicar la deducción',
        parrafos: ['Algunos ejemplos habituales en empresas de la Región:'],
        lista: [
          { t: 'Nuevos productos', d: 'Desarrollo de productos con mejoras técnicas relevantes frente a lo que existe.' },
          { t: 'Mejora de procesos', d: 'Nuevos procesos de fabricación o transformación, automatización, eficiencia.' },
          { t: 'Software', d: 'Desarrollo de aplicaciones o sistemas con novedad técnica.' },
          { t: 'Agroalimentario', d: 'Nuevas variedades, técnicas de cultivo o procesos de conservación.' },
        ],
      },
      {
        h2: 'De la idea a la deducción aplicada',
        parrafos: [],
        lista: [
          { t: 'Análisis de proyectos', d: 'Revisamos sus proyectos con perfil técnico y fiscal y te decimos cuáles pueden encajar.' },
          { t: 'Documentación', d: 'Preparamos la memoria técnica y la justificación de los gastos.' },
          { t: 'Seguridad jurídica', d: 'Te asesoramos sobre el informe motivado y las opciones para aplicar la deducción con seguridad.' },
          { t: 'Aplicación', d: 'Coordinamos la deducción con tu impuesto de sociedades.' },
        ],
      },
      {
        h2: 'Ingenieros, economistas y abogados en el mismo equipo',
        parrafos: [
          'En nuestro equipo hay ingenieros, además de economistas y abogados: podemos valorar la parte técnica del proyecto y la fiscal a la vez, que es justo lo que exige este incentivo.',
        ],
      },
    ],
    faqs: [
      { q: '¿Mi empresa puede aplicar la deducción por I+D+i si es pequeña?', a: 'Sí. El tamaño no es un requisito: lo que cuenta es que el proyecto cumpla las condiciones de investigación, desarrollo o innovación tecnológica.' },
      { q: '¿Qué diferencia hay entre I+D e innovación tecnológica?', a: 'La I+D busca conocimientos o productos sustancialmente nuevos; la innovación tecnológica, mejoras significativas sobre lo existente. Tienen tratamientos distintos y hay que clasificarlas bien.' },
      { q: '¿Qué es el informe motivado?', a: 'Es un informe que emite la Administración sobre la calificación de un proyecto como I+D o innovación y que da seguridad jurídica ante Hacienda. Te explicamos cuándo conviene solicitarlo.' },
      { q: '¿Puedo aplicar la deducción aunque tenga pérdidas?', a: 'Hay opciones para aprovechar la deducción en ejercicios posteriores o en determinadas condiciones. Lo estudiamos con tu caso.' },
      { q: '¿Qué activos entran en el Patent Box?', a: 'Determinados activos intangibles, como patentes o software protegido, cumpliendo los requisitos de la ley. No todas las marcas o conocimientos entran, por eso conviene analizarlo antes.' },
    ],
    relacionadas: ['fiscal', 'financiero', 'contable'],
    validado: false,
  },

  // ───────────────────────────────────────────────────────────── FORMACIÓN
  formacion: {
    title: 'Formación bonificada para empresas en Murcia | Serveco',
    metaDescription:
      'Formación bonificada para empresas: cursos para tu plantilla con cargo al crédito de formación y gestión completa ante FUNDAE. Serveco, desde 1977.',
    h1: 'Formación bonificada para empresas',
    lead:
      'Tu empresa dispone cada año de un crédito para formar a tu plantilla. Te ayudamos a aprovecharlo: organizamos los cursos y gestionamos toda la tramitación.',
    busquedaPrincipal: 'formación bonificada para empresas',
    secciones: [
      {
        h2: 'Formación bonificada: el crédito que tu empresa ya tiene',
        parrafos: [
          'Las empresas que cotizan por formación profesional disponen cada año de un crédito para formar a sus trabajadores. Ese crédito se recupera bonificando las cotizaciones a la Seguridad Social, de modo que la formación puede tener un coste muy bajo o nulo para la empresa.',
          'Muchas empresas no lo usan porque desconocen que lo tienen o por la tramitación. Nosotros nos ocupamos de ella.',
        ],
      },
      {
        h2: 'Gestión completa de la formación bonificada',
        parrafos: [],
        lista: [
          { t: 'Cálculo del crédito', d: 'Te decimos de cuánto crédito dispone tu empresa este año.' },
          { t: 'Plan de formación', d: 'Proponemos cursos útiles para tu plantilla y tu sector.' },
          { t: 'Gestión ante FUNDAE', d: 'Comunicaciones de inicio y fin, documentación y control de la bonificación.' },
          { t: 'Aplicación en nóminas', d: 'Coordinamos la bonificación con su área laboral.' },
        ],
      },
      {
        h2: 'Cursos para tu plantilla',
        parrafos: [
          'Formación ligada a tu actividad: idiomas, informática, prevención, gestión, atención al cliente, cursos técnicos del sector y otros. Lo importante es que sirva a tu empresa y a sus trabajadores.',
        ],
      },
      {
        h2: 'Formación coordinada con su gestión laboral',
        parrafos: [
          'La bonificación se aplica en sus cotizaciones, así que conviene que la formación y la gestión laboral vayan de la mano. Si llevamos también sus nóminas, lo coordinamos todo y la formación no se convierte en un trámite más para ti.',
        ],
      },
    ],
    faqs: [
      { q: '¿Cuánto crédito de formación tiene mi empresa?', a: 'Depende de lo que tu empresa cotizó por formación profesional el año anterior y de su tamaño. Se lo calculamos sin compromiso.' },
      { q: '¿Qué pasa si no uso el crédito de formación?', a: 'En general, el crédito que no se usa en el año no se recupera, salvo algunas posibilidades para empresas pequeñas. Por eso conviene planificar la formación a principios de año.' },
      { q: '¿Los cursos son gratis para la empresa?', a: 'El coste se compensa con la bonificación en las cotizaciones hasta el límite de su crédito; en algunos casos la empresa debe aportar una parte. Se lo detallamos antes de empezar.' },
      { q: '¿Podéis hacer los cursos en línea?', a: 'Sí, hay modalidades presenciales, en línea y mixtas. Elegimos la que mejor encaje con tu plantilla.' },
      { q: '¿Qué es FUNDAE?', a: 'Es la Fundación Estatal para la Formación en el Empleo, el organismo a través del que se gestiona la formación bonificada de las empresas.' },
    ],
    relacionadas: ['laboral', 'financiero'],
    validado: false,
  },
};

export function getAreaSeo(slug: string): AreaSeo | undefined {
  return AREAS_SEO[slug];
}
