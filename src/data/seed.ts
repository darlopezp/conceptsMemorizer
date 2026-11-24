export interface Card {
  id: string
  title: string
  /** where the wording comes from, shown next to the title */
  source: string
  group: string
  /** literal text to memorize; every line break starts a separate fragment */
  text: string
  paused?: boolean
  /** nickname of whoever shared it; only community cards have one */
  author?: string
  /** certamen it belongs to; cards saved before there was a second one have none and belong to the first */
  exam?: number
  /** how likely it is to come up in the exam, 1 being the most likely; cards without one go last */
  priority?: Priority
}

export type Priority = 1 | 2 | 3 | 4

export const PRIORITY_NAMES: Record<Priority, string> = {
  1: 'Muy alta',
  2: 'Alta',
  3: 'Probable',
  4: 'Posible',
}

const G1 = 'Dato personal y dato sensible'
const G2 = 'Responsable y encargado'
const G3 = 'Falencias de la Ley 19.628'
const G4 = 'Principios de la Ley 21.719'
const G5 = 'Ámbito de aplicación'
const G6 = 'Consentimiento y fuentes'
const G7 = 'Derechos del titular'

export const EXAM_1_CARDS: Card[] = [
  {
    id: 'dato-personal-21719',
    title: 'Dato personal',
    source: 'Ley 21.719, art. 2',
    group: G1,
    text: 'cualquier información vinculada o referida a una persona natural identificada o identificable. Se considerará identificable toda persona cuya identidad pueda determinarse, directa o indirectamente, en particular mediante uno o más identificadores, tales como el nombre, el número de cédula de identidad, el análisis de elementos propios de la identidad física, fisiológica, genética, psíquica, económica, cultural o social de dicha persona.',
  },
  {
    id: 'dato-sensible-21719',
    title: 'Datos personales sensibles',
    source: 'Ley 21.719, art. 2',
    group: G1,
    text: 'tendrán esta condición aquellos datos personales que se refieren a las características físicas o morales de las personas o a hechos o circunstancias de su vida privada o intimidad, que revelen el origen étnico o racial, la afiliación política, sindical o gremial, la situación socioeconómica, las convicciones ideológicas o filosóficas, las creencias religiosas, los datos relativos a la salud, al perfil biológico humano, los datos biométricos, y la información relativa a la vida sexual, a la orientación sexual y a la identidad de género de una persona natural.',
  },
  {
    id: 'dato-personal-19628',
    title: 'Datos personales',
    source: 'Ley 19.628, art. 2',
    group: G1,
    text: 'los relativos a cualquier información concerniente a personas naturales, identificadas o identificables.',
  },
  {
    id: 'dato-sensible-19628',
    title: 'Datos sensibles',
    source: 'Ley 19.628, art. 2',
    group: G1,
    text: 'aquellos datos personales que se refieren a las características físicas o morales de las personas o a hechos o circunstancias de su vida privada o intimidad, tales como los hábitos personales, el origen racial, las ideologías y opiniones políticas, las creencias o convicciones religiosas, los estados de salud físicos o psíquicos y la vida sexual.',
  },
  {
    id: 'responsable-ppt',
    title: 'Responsable',
    source: 'PPT',
    group: G2,
    text: 'persona natural o jurídica, pública o privada, a quien compete decidir acerca del tratamiento de datos personales, con independencia de si los datos son tratados directamente por él o a través de un tercero o mandatario, y de su localización.',
  },
  {
    id: 'responsable-21719',
    title: 'Responsable',
    source: 'Ley 21.719 oficial',
    group: G2,
    text: 'toda persona natural o jurídica, pública o privada, que decide acerca de los fines y medios del tratamiento de datos personales, con independencia de si los datos son tratados directamente por ella o a través de un tercero mandatario o encargado.',
  },
  {
    id: 'encargado-ppt',
    title: 'Encargado',
    source: 'PPT',
    group: G2,
    text: 'el que solo o conjuntamente con otro trate datos por cuenta de otro.',
  },
  {
    id: 'encargado-21719',
    title: 'Tercero mandatario o encargado',
    source: 'Ley 21.719 oficial',
    group: G2,
    text: 'la persona natural o jurídica que trate datos personales, por cuenta del responsable de datos.',
  },
  {
    id: 'falencias-principales',
    title: 'Las 5 falencias principales',
    source: 'Ley 19.628',
    group: G3,
    text: [
      'La falta de un órgano administrativo fiscalizador.',
      'La inexistencia de un procedimiento de reclamo idóneo.',
      'La ausencia de un catálogo de infracciones y sanciones efectivas.',
      'La inexistente regulación para la transferencia internacional de datos.',
      'El no exigir la aplicación de medidas de seguridad.',
    ].join('\n'),
  },
  {
    id: 'falencias-otras',
    title: 'Falencias 6 a 8',
    source: 'Ley 19.628',
    group: G3,
    text: [
      'La falta de autorización de los titulares de datos por un sistema que establece gran cantidad de excepciones al consentimiento.',
      'Ausencia de normas precisas para la responsabilidad civil extracontractual adaptadas al caso.',
      'La inexistencia de tipos penales específicos asociados a la materia.',
    ].join('\n'),
  },
  {
    id: 'principios-nombres',
    title: 'Los 7 principios',
    source: 'Ley 21.719',
    group: G4,
    text: 'Licitud, finalidad, proporcionalidad, calidad, seguridad, responsabilidad, información.',
  },
  {
    id: 'principios-contenido',
    title: 'Contenido de los 7 principios',
    source: 'Ley 21.719',
    group: G4,
    text: [
      'Licitud: el tratamiento necesita una fuente que lo autorice: consentimiento del titular o la ley.',
      'Finalidad: usar el dato solo para el fin informado.',
      'Proporcionalidad: tratar solo los datos necesarios; el riesgo de filtración es directamente proporcional al volumen. Si se puede eliminar, bloquear o anonimizar, hay que hacerlo.',
      'Calidad: exacto, completo, actualizado; responsabilidad compartida con el titular.',
      'Seguridad: evitar filtraciones; invertir, capacitar, limitar accesos.',
      'Responsabilidad: multa y además demanda de indemnización de perjuicios.',
      'Información: informar al titular la finalidad al pedir su autorización.',
    ].join('\n'),
  },
  {
    id: 'ambito-19628',
    title: 'Ámbito de aplicación',
    source: 'Ley 19.628, art. 1',
    group: G5,
    text: 'El tratamiento de los datos de carácter personal en registros o bancos de datos por organismos públicos o por particulares se sujetará a las disposiciones de esta ley, con excepción del que se efectúe en ejercicio de las libertades de emitir opinión y de informar (art. 19 N° 12 de la Constitución). Cualquiera sea la forma (automatizada o manual), por personas naturales o jurídicas.',
  },
  {
    id: 'fuentes-tratamiento',
    title: 'Fuentes del tratamiento',
    source: 'Art. 4',
    group: G6,
    text: 'Solo la ley o el consentimiento expreso del titular.',
  },
  {
    id: 'caracteristicas-consentimiento',
    title: 'Características del consentimiento',
    source: 'Art. 4',
    group: G6,
    text: 'Informado, expreso, escrito, revocable.',
  },
  {
    id: 'derechos-caracteristicas',
    title: 'Características de los derechos del titular',
    source: 'Ley 19.628',
    group: G7,
    text: 'Gratuitos; no pueden limitarse por acto o convención; doble función: los ejerce el titular y también la institución que trata el dato.',
  },
  {
    id: 'derechos-contenido',
    title: 'Los 4 derechos del titular',
    source: 'Ley 19.628',
    group: G7,
    text: [
      'Información: procedencia, destinatario, finalidad e individualización de con quién se comparten los datos regularmente.',
      'Cancelación: eliminar el dato cuando su almacenamiento carezca de fundamento legal, haya caducado, o se haya entregado voluntariamente o se use para comunicaciones comerciales.',
      'Modificación: cuando los datos sean erróneos, inexactos, equívocos o incompletos.',
      'Bloqueo: datos cuya exactitud no pueda establecerse o cuya vigencia sea dudosa, y que no corresponda cancelar.',
    ].join('\n'),
  },
]

const S = 'Sanciones y multas'
const D = 'Datos personales y sensibles'
const L = 'Geolocalización y cookies'
const P = 'Principios, derechos y deberes'

/** A certamen 1 card asked for again: same wording under a new id, so its progress starts over. */
function again(id: string, priority: Priority) {
  const card = EXAM_1_CARDS.find((c) => c.id === id)!
  return { ...card, id: `c2-${id}`, group: P, priority }
}

/**
 * Certamen 2: Ley 21.719 desde el proyecto de ley en adelante, más la clase de multas y sanciones.
 * Written by topic and sorted by priority, so new cards come up in training most likely first.
 */
export const EXAM_2_CARDS: Card[] = (
  [
    {
      id: 'c2-categorias-infraccion',
      priority: 1,
      title: 'Las 3 categorías de infracción',
      source: 'Ley 21.719, arts. 34 bis a 34 quáter',
      group: S,
      text: [
        'Leves: fallas de información, transparencia y respuesta; amonestación escrita o multa de hasta 5.000 UTM.',
        'Graves: tratar o ceder datos sin base legítima; multa de hasta 10.000 UTM.',
        'Gravísimas: fraude e incumplir a la Agencia; multa de hasta 20.000 UTM.',
      ].join('\n'),
    },
    {
      id: 'c2-ejemplo-por-categoria',
      priority: 1,
      title: 'Un ejemplo por categoría',
      source: 'Clase de sanciones',
      group: S,
      text: [
        'Leve: no tener en la página web una dirección electrónica o postal para que el titular se comunique.',
        'Grave: tratar datos sin consentimiento del titular ni fundamento legal.',
        'Gravísima: tratar datos en forma fraudulenta.',
      ].join('\n'),
    },
    {
      id: 'c2-infracciones-leves',
      priority: 1,
      title: 'Infracciones leves',
      source: 'Art. 34 bis',
      group: S,
      text: [
        'Incumplir total o parcialmente el deber de información y transparencia.',
        'Carecer de domicilio postal, correo electrónico o medio equivalente, actualizado y operativo, para que el titular se comunique y ejerza sus derechos.',
        'Omitir la respuesta, o responder en forma incompleta o fuera de plazo, a las solicitudes del titular.',
        'Omitir el envío a la Agencia de las comunicaciones que exigen la ley y su reglamento.',
        'Incumplir las instrucciones generales de la Agencia.',
      ].join('\n'),
    },
    {
      id: 'c2-infracciones-graves',
      priority: 1,
      title: 'Infracciones graves',
      source: 'Art. 34 ter',
      group: S,
      text: [
        'Tratar datos personales sin consentimiento del titular o sin un fundamento legal que dé licitud al tratamiento.',
        'Comunicar o ceder datos sin consentimiento, cuando se necesita, o para un fin distinto del autorizado.',
        'Tratar datos inexactos, incompletos o desactualizados, salvo que actualizarlos le corresponda al titular.',
        'Vulnerar el deber de secreto o confidencialidad.',
      ].join('\n'),
    },
    {
      id: 'c2-infracciones-gravisimas',
      priority: 1,
      title: 'Infracciones gravísimas',
      source: 'Art. 34 quáter',
      group: S,
      text: [
        'Tratar datos en forma fraudulenta.',
        'Incumplir la resolución de la Agencia que resuelve el reclamo de un titular sobre acceso, rectificación, supresión, oposición, portabilidad o bloqueo.',
      ].join('\n'),
    },
    {
      id: 'c2-subsanar',
      priority: 2,
      title: 'Medidas para subsanar',
      source: 'Ley 21.719',
      group: S,
      text: [
        'La Agencia señalará las medidas tendientes a subsanar la causal, que deben adoptarse en un plazo no mayor a 60 días.',
        'Si no se adoptan, la multa tiene un recargo del 50%.',
      ].join('\n'),
    },
    {
      id: 'c2-atenuantes-agravantes',
      priority: 3,
      title: 'Atenuantes y agravantes',
      source: 'Art. 36',
      group: S,
      text: [
        'Atenuantes: las acciones unilaterales de reparación del responsable y los acuerdos reparatorios con los titulares afectados.',
        'Agravante: la reiteración de infracciones.',
      ].join('\n'),
    },
    {
      id: 'c2-criterio-agencia',
      priority: 3,
      title: 'Criterio de la Agencia',
      source: 'Art. 33',
      group: S,
      text: [
        'La Agencia no busca quebrar a las empresas.',
        'Si es la primera infracción, considera el tamaño, los ingresos y las gestiones previas, como la capacitación.',
        'Si hay reiteración, agrava la sanción.',
      ].join('\n'),
    },
    {
      id: 'c2-ley-sin-dientes',
      priority: 1,
      title: 'Por qué la ley antigua no tenía dientes',
      source: 'Ley 19.628',
      group: S,
      text: [
        'No tenía un órgano fiscalizador.',
        'Su procedimiento era engorroso: solo existía el amparo ante el juez civil.',
        'Sus multas iban de 2 a 50 UTM, tan bajas que las empresas las incorporaban a su presupuesto.',
      ].join('\n'),
    },
    {
      id: 'c2-compra-base-datos',
      priority: 3,
      title: 'Compra de una base de datos',
      source: 'Clase de sanciones',
      group: S,
      text: 'Responde el comprador: como responsable debe comprar algo legítimo y poder mostrar el consentimiento de cada titular o la ley que autoriza el tratamiento.',
    },
    {
      id: 'c2-dato-personal-ppt',
      priority: 3,
      title: 'Dato personal',
      source: 'PPT, Ley 21.719',
      group: D,
      text: [
        'cualquier información vinculada o referida a una persona natural, identificada o identificable.',
        'Se considerará identificable toda persona cuya identidad pueda determinarse directa o indirectamente, en particular mediante uno o más identificadores, tales como el nombre, el número de cédula de identidad, el análisis de elementos propios de la identidad física, fisiológica, genética, psíquica, económica, cultural o social de dicha persona, excluyendo aquellos casos en el que el esfuerzo de identificación sea desproporcionado.',
      ].join('\n'),
    },
    {
      id: 'c2-identificada-identificable',
      priority: 3,
      title: 'Identificada e identificable',
      source: 'Clase',
      group: D,
      text: [
        'Identificada es la persona que ya se ve.',
        'Identificable es aquella cuya identidad se puede determinar con un paso adicional, como un código reversible que se vincula al nombre.',
      ].join('\n'),
    },
    {
      id: 'c2-dato-sensible-ppt',
      priority: 2,
      title: 'Dato personal sensible',
      source: 'PPT, Ley 21.719',
      group: D,
      text: 'Sólo tendrán esta condición aquellos datos personales que revelen el origen étnico o racial, la afiliación política, sindical o gremial, las convicciones ideológicas o filosóficas, las creencias religiosas, los datos relativos a la salud, al perfil biológico humano, los datos biométricos y la información relativa a la vida sexual, a la orientación sexual y a la identidad de género de una persona natural.',
    },
    {
      id: 'c2-sensibles-tres-grupos',
      priority: 2,
      title: 'Los 10 datos sensibles en 3 grupos',
      source: 'Mnemotecnia',
      group: D,
      text: [
        'Quién eres: origen étnico o racial, vida sexual, orientación sexual, identidad de género.',
        'Qué piensas: afiliación política, sindical o gremial; convicciones ideológicas o filosóficas; creencias religiosas.',
        'Tu cuerpo: datos de salud, perfil biológico humano, datos biométricos.',
      ].join('\n'),
    },
    {
      id: 'c2-sensible-que-cambio',
      priority: 2,
      title: 'Dato sensible: qué cambió',
      source: 'Ley 19.628 frente a Ley 21.719',
      group: D,
      text: [
        'Lista: la ley antigua daba ejemplos; la nueva dice que solo tendrán esta condición los que enumera.',
        'Salud: de estados de salud físicos o psíquicos a salud en sentido amplio, más perfil biológico y datos genéticos.',
        'Datos nuevos: biométricos, orientación sexual, identidad de género, afiliación sindical o gremial.',
        'Consecuencia: mayor seguridad, mayor multa y más riesgo en una filtración.',
      ].join('\n'),
    },
    {
      id: 'c2-salud-perfil-biologico',
      priority: 4,
      title: 'Salud y perfil biológico',
      source: 'Clase',
      group: D,
      text: [
        'Datos de salud: el más amplio de los sensibles, como la depresión, la presión alta o el tipo de sangre.',
        'Perfil biológico: datos genéticos como el ADN y datos proteicos o metabólicos, como el perfil de lípidos.',
        'La diferencia es meramente retórica: en una demanda o una sanción todos caen como dato sensible.',
      ].join('\n'),
    },
    {
      id: 'c2-geolocalizacion',
      priority: 3,
      title: 'Geolocalización',
      source: 'Clase',
      group: L,
      text: 'toda la información que se obtiene sobre la ubicación y el desplazamiento de una persona: su espacio, su dinámica y su perfil de movilidad.',
    },
    {
      id: 'c2-geolocalizacion-requisitos',
      priority: 3,
      title: 'Requisitos para tratar la geolocalización',
      source: 'Ley 21.719',
      group: L,
      text: [
        'Informar que se tratarán datos de localización o movilidad, y por qué medios.',
        'Exponer la finalidad de captar el dato.',
        'Informar la duración del tratamiento.',
        'Informar si los datos se cederán a un tercero para prestar un servicio de valor añadido.',
        'Obtener la autorización escrita del titular.',
      ].join('\n'),
    },
    {
      id: 'c2-cookies',
      priority: 4,
      title: 'Cookies',
      source: 'Clase',
      group: L,
      text: [
        'Archivo con datos de navegación que permite a una página recordar al usuario.',
        'Cuando se pasa de la simple visualización a comprar o perfilar, se necesita la autorización del usuario.',
      ].join('\n'),
    },
    again('principios-nombres', 3),
    again('principios-contenido', 3),
    {
      id: 'c2-principios-infracciones',
      priority: 3,
      title: 'Los 7 principios y su infracción',
      source: 'PPT, Ley 21.719',
      group: P,
      text: [
        'Licitud: tratar sin consentimiento ni fundamento legal es grave.',
        'Finalidad: ceder datos para un fin distinto del autorizado es grave.',
        'Proporcionalidad: si no se necesita un dato sensible, no se pide.',
        'Calidad: tratar datos inexactos es grave, salvo que actualizarlos corresponda al titular.',
        'Seguridad: acreditar medidas de seguridad permite pedir una rebaja de la multa.',
        'Responsabilidad: además de la multa, se responde por la indemnización de perjuicios.',
        'Información: incumplir el deber de información y transparencia es leve.',
      ].join('\n'),
    },
    {
      id: 'c2-principios-ley-publicada',
      priority: 4,
      title: 'Los 8 principios de la ley publicada',
      source: 'Ley 21.719 oficial',
      group: P,
      text: 'Licitud y lealtad, finalidad, proporcionalidad, calidad, responsabilidad, seguridad, transparencia e información, y confidencialidad.',
    },
    {
      id: 'c2-ambito-21719',
      priority: 4,
      title: 'Ámbito de aplicación',
      source: 'Ley 21.719',
      group: P,
      text: [
        'Todo tratamiento de datos personales de personas naturales o jurídicas, incluidos los órganos públicos, que no esté regido por una ley especial.',
        'Es supletoria: la ley especial manda en lo que regula y esta ley se aplica en todo lo demás.',
      ].join('\n'),
    },
    again('responsable-ppt', 3),
    again('encargado-ppt', 3),
    {
      id: 'c2-responsable-encargado',
      priority: 3,
      title: 'Responsable y encargado: quién responde',
      source: 'Clase',
      group: P,
      text: [
        'El responsable decide; el encargado trata por cuenta del responsable.',
        'El titular demanda al responsable, y este puede repetir contra el encargado si lo pactó por contrato.',
      ].join('\n'),
    },
    {
      id: 'c2-derechos-titular',
      priority: 4,
      title: 'Derechos del titular',
      source: 'Ley 21.719',
      group: P,
      text: 'Acceso, rectificación, supresión, oposición, portabilidad y bloqueo.',
    },
    {
      id: 'c2-deberes-responsable',
      priority: 4,
      title: 'Deberes del responsable',
      source: 'Ley 21.719, art. 14',
      group: P,
      text: [
        'Información y transparencia: tener los datos del titular de manera regular, ordenada y acotada, y mantener una vía de contacto visible en la página web.',
        'Secreto o confidencialidad: no filtrar ni ceder los datos.',
        'Seguridad: medidas de lo simple a lo complejo, como limitar accesos, usar códigos y capacitar al personal.',
      ].join('\n'),
    },
  ] satisfies Card[]
)
  .map((card) => ({ ...card, exam: 2 }))
  .sort((a, b) => a.priority - b.priority)

const EV = 'Preguntas de la evaluación'
const T1 = 'Fundamentos de seguridad'
const T2 = 'Cifrado y llaves'
const T3 = 'Privacidad desde el diseño'
const T4 = 'Consentimiento y derechos en el sistema'
const T5 = 'Logs, incidentes y brechas'

/**
 * Examen: the six questions of the last evaluation answered with the teacher's corrections,
 * plus the technical theory (clases 1 a 6). Sorted by priority like the certamen 2.
 */
export const EXAM_3_CARDS: Card[] = (
  [
    {
      id: 'ex-sensibles-proteccion',
      priority: 1,
      title: 'Datos sensibles desde su protección',
      source: 'Evaluación, pregunta 1',
      group: EV,
      text: [
        'Son aquellos datos personales que se refieren a las características físicas o morales de las personas o a hechos o circunstancias de su vida privada o intimidad: se asocian a la intimidad y al carácter privado del titular del dato.',
        'Sólo tendrán esta condición los que revelen el origen étnico o racial, la afiliación política, sindical o gremial, las convicciones ideológicas o filosóficas, las creencias religiosas, los datos relativos a la salud, al perfil biológico humano, los datos biométricos y la información relativa a la vida sexual, a la orientación sexual y a la identidad de género de una persona natural.',
        'Por eso tienen una protección reforzada: por regla general solo se tratan con el consentimiento expreso del titular o cuando la ley lo autoriza.',
        'Exigen un mayor grado de seguridad para mantener el secreto, y su tratamiento indebido o su filtración se sanciona con multas más altas.',
      ].join('\n'),
    },
    {
      id: 'ex-responsable',
      priority: 1,
      title: 'Responsable del tratamiento',
      source: 'Evaluación, pregunta 2',
      group: EV,
      text: [
        'Es quien realiza el tratamiento y decide sobre él: la persona natural o jurídica, pública o privada, a quien compete decidir acerca del tratamiento de datos personales, con independencia de si los datos son tratados directamente por él o a través de un tercero o mandatario, y de su localización.',
        'Tiene responsabilidad y obligaciones de seguridad: informar al titular, guardar secreto o confidencialidad y adoptar medidas de seguridad que eviten filtraciones.',
        'Responde ante el titular con multas e indemnización de perjuicios, y puede repetir contra el encargado si lo pactó por contrato.',
        'Ejemplo: la universidad es responsable de la nómina de sus profesores, y el banco que paga los honorarios por su cuenta es el encargado.',
      ].join('\n'),
    },
    {
      id: 'ex-geolocalizacion',
      priority: 1,
      title: 'Geolocalización y sus requisitos',
      source: 'Evaluación, pregunta 3',
      group: EV,
      text: [
        'Son los datos referidos a la ubicación, la movilidad y el desplazamiento de una persona natural, medidos con un elemento técnico como el celular, las cookies o la conexión a una antena o red wifi.',
        'Requisitos: informar que se tratarán datos de localización o movilidad y por qué medios, exponer la finalidad, informar la duración del tratamiento e informar si se cederán a un tercero para un servicio de valor añadido.',
        'Además, obtener la autorización escrita del titular.',
        'Y respetar los principios: una fuente que autorice el tratamiento, usarlos solo para el fin indicado, que sean exactos y actualizados, pedir solo los necesarios y evitar filtraciones.',
      ].join('\n'),
    },
    {
      id: 'ex-biometricos',
      priority: 1,
      title: 'Datos biométricos',
      source: 'Evaluación, pregunta 4',
      group: EV,
      text: [
        'Son datos personales sensibles obtenidos mediante mecanismos tecnológicos a partir de rasgos físicos, fisiológicos o de conducta de una persona, que permiten identificarla de forma única.',
        'Se asocian a las huellas digitales, el iris, la palma de la mano, los rasgos faciales o la voz.',
        'Características: son únicos de cada persona, permanentes y no se pueden cambiar si se filtran, a diferencia de una contraseña.',
        'Son nuevos en la Ley 21.719, porque la ley antigua no los consideraba, y como datos sensibles exigen consentimiento expreso, mayor seguridad y una multa mayor.',
        'Al tratarlos se debe informar al titular el sistema biométrico usado, la finalidad, el período de uso y cómo ejercer sus derechos.',
      ].join('\n'),
    },
    {
      id: 'ex-infracciones-sanciones',
      priority: 1,
      title: 'Infracciones y sanciones (arts. 34 y 35)',
      source: 'Evaluación, pregunta 5',
      group: EV,
      text: [
        'Leves: fallas de información, transparencia y respuesta, como no tener un correo o domicilio para que el titular se comunique; amonestación escrita o multa de hasta 5.000 UTM.',
        'Graves: tratar o ceder datos sin base legítima, como tratarlos sin consentimiento ni fundamento legal; multa de hasta 10.000 UTM.',
        'Gravísimas: fraude e incumplir a la Agencia, como tratar datos en forma fraudulenta; multa de hasta 20.000 UTM.',
        'La Agencia fija medidas para subsanar en un plazo no mayor a 60 días, con un recargo del 50% si no se adoptan, y el titular puede demandar indemnización de perjuicios.',
      ].join('\n'),
    },
    {
      id: 'ex-atenuantes-criterio',
      priority: 1,
      title: 'Atenuantes y su criterio (art. 36)',
      source: 'Evaluación, pregunta 6',
      group: EV,
      text: [
        'Atenuantes: las acciones unilaterales de reparación del responsable, los acuerdos reparatorios con los titulares afectados, la autodenuncia y acreditar que se aplicaron medidas de seguridad.',
        'Agravante: la reiteración de infracciones.',
        'Criterio: son criterios de aplicación que permiten regular las multas y sanciones según cada caso, porque la Agencia no busca quebrar a las empresas.',
        'Considera el tamaño, los ingresos, si es la primera infracción y las gestiones previas, como capacitar al personal, para premiar a quien repara y corrige.',
        'Ejemplo: la universidad se autodenuncia, reconoce que no tiene los consentimientos, capacita a su personal y desde ahora pide los datos con consentimiento.',
      ].join('\n'),
    },
    {
      id: 'ex-conceptos-seguridad',
      priority: 2,
      title: 'Activo, amenaza, vulnerabilidad y riesgo',
      source: 'Clase 1',
      group: T1,
      text: [
        'Activo: elemento que tiene valor para la organización, como la información o los sistemas que la procesan.',
        'Amenaza: evento o agente que puede causar daño a un activo.',
        'Vulnerabilidad: debilidad de un sistema que una amenaza puede aprovechar.',
        'Riesgo: combina la probabilidad de que una amenaza aproveche una vulnerabilidad con el impacto que tendría sobre el activo.',
      ].join('\n'),
    },
    {
      id: 'ex-triada-cia',
      priority: 2,
      title: 'Triángulo CIA',
      source: 'Clase 1',
      group: T1,
      text: [
        'Confidencialidad: solo las personas autorizadas acceden a la información.',
        'Integridad: la información se mantiene correcta y protegida frente a alteraciones indebidas, accidentales o maliciosas.',
        'Disponibilidad: la información y los sistemas están accesibles cuando se necesitan.',
      ].join('\n'),
    },
    {
      id: 'ex-autenticacion-no-repudio',
      priority: 3,
      title: 'Autenticación y no repudio',
      source: 'Clase 1, principios complementarios',
      group: T1,
      text: [
        'Autenticación: verifica que una persona o entidad sea quien afirma ser.',
        'No repudio: entrega evidencia atribuible al autor de una acción, para que no pueda negar que la realizó.',
      ].join('\n'),
    },
    {
      id: 'ex-factores-brecha',
      priority: 3,
      title: 'Factores que facilitan una brecha',
      source: 'Clase 1, ciberseguridad en Chile',
      group: T1,
      text: [
        'Dependencia de terceros: una falla de seguridad en un proveedor puede afectar a la organización que usa sus servicios.',
        'Ausencia de autenticación multifactor: el acceso queda expuesto si se compromete la única credencial exigida.',
        'Credenciales comprometidas: el robo o la reutilización de contraseñas permite accesos indebidos.',
        'Falta de cifrado en reposo: los datos sensibles almacenados quedan legibles si alguien obtiene acceso a ellos.',
      ].join('\n'),
    },
    {
      id: 'ex-datos-en-software',
      priority: 4,
      title: 'Protección de datos en el software',
      source: 'Clase 1',
      group: T1,
      text: [
        'Cumplir se traduce en decisiones concretas: qué datos se recolectan, quién puede acceder a ellos y cómo se registran las operaciones.',
        'Minimización: recolectar y tratar solo los datos necesarios para la finalidad del sistema.',
        'Si el tratamiento se basa en el consentimiento, el sistema debe permitir revocarlo.',
        'Los controles técnicos y los registros de auditoría permiten acreditar las medidas de protección; una brecha mal gestionada tiene consecuencias operativas, legales y reputacionales.',
      ].join('\n'),
    },
    {
      id: 'ex-cifrado',
      priority: 2,
      title: 'Cifrado',
      source: 'Clase 2',
      group: T2,
      text: [
        'Transforma información legible en una representación ilegible mediante un algoritmo y una llave; el dato original se recupera al descifrarlo con la llave correspondiente.',
        'Algoritmo: método matemático que realiza la transformación.',
        'Llave: parámetro que determina el resultado y permite cifrar o descifrar.',
        'Protege la confidencialidad y es una medida de defensa en profundidad: si alguien extrae los datos, siguen ilegibles mientras la llave esté protegida.',
      ].join('\n'),
    },
    {
      id: 'ex-estados-dato',
      priority: 2,
      title: 'Estados del dato',
      source: 'Clase 2',
      group: T2,
      text: [
        'En reposo: almacenado en bases de datos, archivos o respaldos.',
        'En tránsito: transmitido entre cliente y servidor o entre servicios; lo protege TLS, el protocolo que usa HTTPS.',
        'En uso: siendo procesado por una aplicación; es el estado más difícil de proteger y puede requerir técnicas avanzadas.',
      ].join('\n'),
    },
    {
      id: 'ex-tipos-cifrado',
      priority: 2,
      title: 'Cifrado simétrico, asimétrico e híbrido',
      source: 'Clase 2',
      group: T2,
      text: [
        'Simétrico: usa la misma llave para cifrar y descifrar; es rápido y sirve para grandes volúmenes. Su referencia es AES, y 3DES está en desuso.',
        'Asimétrico: usa un par de llaves, pública y privada. Se cifra con la pública del destinatario y se descifra con su privada; se firma con la privada y se verifica con la pública. Ejemplos: RSA y ECC.',
        'Híbrido: usa el asimétrico para establecer de forma segura las llaves de sesión y el simétrico para proteger los datos. Lo usa TLS.',
      ].join('\n'),
    },
    {
      id: 'ex-cifrado-hash-token',
      priority: 2,
      title: 'Cifrado, hashing y tokenización',
      source: 'Clase 2',
      group: T2,
      text: [
        'Cifrado: se usa cuando el sistema necesita recuperar el dato original.',
        'Hashing: transformación unidireccional que permite comparar o verificar datos sin recuperarlos; SHA-256 sirve para verificar integridad.',
        'Tokenización: sustituye un dato sensible por un token, y el dato se recupera consultando la asociación guardada en una bóveda segura (vault).',
      ].join('\n'),
    },
    {
      id: 'ex-gestion-llaves',
      priority: 3,
      title: 'Gestión de llaves',
      source: 'Clase 2',
      group: T2,
      text: [
        'Almacenamiento separado: llaves fuera del código fuente y separadas de los datos cifrados, por ejemplo en un servicio de gestión de secretos.',
        'Acceso mínimo: limitar quién usa o administra las llaves, y separar su administración de la de los datos.',
        'Rotación: definir cuándo renovar las llaves según la sensibilidad de los datos y el nivel de riesgo.',
        'Auditoría: registrar los accesos y cambios relevantes sobre las llaves.',
      ].join('\n'),
    },
    {
      id: 'ex-eleccion-tecnica',
      priority: 3,
      title: 'Cómo elegir la técnica',
      source: 'Clase 2',
      group: T2,
      text: [
        'Se elige según lo que el sistema necesita hacer con el dato.',
        'Si debe recuperar el original, cifrado; si solo debe validar una contraseña, hashing especializado; si opera con un identificador que reemplaza al dato sensible, tokenización.',
        'También se considera en qué estado se protege el dato, cómo se gestionan las llaves y cómo se verifica que la protección funciona.',
      ].join('\n'),
    },
    {
      id: 'ex-privacidad-diseno',
      priority: 2,
      title: 'Privacidad desde el diseño y por defecto',
      source: 'Clase 3',
      group: T3,
      text: [
        'Consiste en incorporar la protección de datos personales desde que se define la arquitectura del sistema.',
        'Desde esa etapa se decide qué datos son necesarios, quién puede acceder a ellos y cómo se protegen durante todo su ciclo de vida.',
        'Por defecto: la configuración más protectora se aplica sin que el titular tenga que activarla.',
      ].join('\n'),
    },
    {
      id: 'ex-principios-privacidad',
      priority: 2,
      title: 'Los 7 principios de privacidad desde el diseño',
      source: 'Clase 3',
      group: T3,
      text: [
        'Prevención: anticipar los riesgos de privacidad antes de que ocurra un incidente.',
        'Privacidad por defecto: aplicar las configuraciones protectoras sin exigir que el titular las active.',
        'Integración en el diseño: incorporar la privacidad como requisito de la arquitectura.',
        'Funcionalidad total: proteger la privacidad sin perder las funcionalidades necesarias del sistema.',
        'Seguridad de extremo a extremo: proteger los datos desde su recolección hasta su eliminación.',
        'Visibilidad y transparencia: hacer comprensible y verificable el tratamiento de datos.',
        'Respeto por el usuario: dar al titular opciones claras y fáciles de usar.',
      ].join('\n'),
    },
    {
      id: 'ex-minimizacion',
      priority: 2,
      title: 'Minimización de datos',
      source: 'Clase 3',
      group: T3,
      text: [
        'Recolectar, conservar y exponer solo los datos necesarios para la finalidad declarada; se relaciona con la finalidad y la proporcionalidad.',
        'Bases de datos: eliminar campos sin finalidad concreta, reducir la precisión cuando basta un dato menos detallado y definir plazos de conservación.',
        'APIs: cada endpoint entrega solo los campos que necesita quien lo consume, usando objetos de respuesta específicos.',
        'URLs y logs: evitar datos sensibles, porque quedan en historiales y generan copias que también hay que proteger.',
      ].join('\n'),
    },
    {
      id: 'ex-seudo-anonimizacion',
      priority: 2,
      title: 'Seudonimización y anonimización',
      source: 'Clase 3',
      group: T3,
      text: [
        'Seudonimización: sustituye los identificadores directos por un código; la persona puede volver a identificarse con información adicional, así que sigue siendo dato personal.',
        'Anonimización: transforma los datos de modo que identificar a la persona deje de ser razonablemente posible; el resultado deja de ser dato personal.',
        'Técnicas: la supresión elimina campos, la generalización reduce su precisión y la agregación resume a nivel de grupo; para seudonimizar se usa una tabla de equivalencias o HMAC.',
      ].join('\n'),
    },
    {
      id: 'ex-control-acceso',
      priority: 3,
      title: 'Control de acceso y RBAC',
      source: 'Clase 3',
      group: T3,
      text: [
        'Autenticación: verifica la identidad de quien accede al sistema.',
        'Autorización: determina qué acciones puede realizar en cada recurso.',
        'RBAC: control de acceso basado en roles; los permisos se asignan a roles y cada usuario recibe los roles que necesita.',
        'Mínimo privilegio: recibir solo los permisos indispensables y por el tiempo necesario.',
        'Separación de funciones: distribuir las tareas críticas entre distintas personas.',
      ].join('\n'),
    },
    {
      id: 'ex-consentimiento-sistema',
      priority: 2,
      title: 'Consentimiento y revocación',
      source: 'Clase 4',
      group: T4,
      text: [
        'Debe ser informado, expreso, registrable y revocable; requiere una acción afirmativa y se otorga por finalidad.',
        'Antes de decidir, la persona debe conocer la finalidad, los destinatarios y los plazos.',
        'El sistema registra quién consintió, para qué finalidad, qué versión del texto aceptó, cuándo, por qué canal y el estado del consentimiento.',
        'La revocación debe ser fácil: se registra la fecha y hora, se conserva el historial, se detiene el tratamiento que dependía del consentimiento y se avisa a los terceros cuando corresponda.',
      ].join('\n'),
    },
    {
      id: 'ex-arco',
      priority: 2,
      title: 'Derechos ARCO+',
      source: 'Clase 4',
      group: T4,
      text: [
        'Acceso: conocer qué datos se tratan, con qué finalidad y a quién se comunican.',
        'Rectificación: corregir datos erróneos, inexactos, equívocos o incompletos.',
        'Supresión o cancelación: eliminar los datos cuando su tratamiento carece de fundamento.',
        'Oposición: oponerse a un tratamiento determinado cuando corresponda.',
        'Bloqueo: suspender temporalmente el tratamiento del dato.',
        'Portabilidad: recibir los datos en un formato estructurado.',
      ].join('\n'),
    },
    {
      id: 'ex-gestion-solicitud',
      priority: 3,
      title: 'Gestión de una solicitud del titular',
      source: 'Clases 4 y 5',
      group: T4,
      text: [
        'Cinco pasos: recepción, verificación de identidad, registro, ejecución y respuesta.',
        'Canal gratuito, fácil de encontrar y disponible aunque la cuenta ya no esté activa, que permita indicar el derecho que se ejerce y sobre qué datos.',
        'Al recibirla se confirma la recepción y se entrega un número de seguimiento.',
        'Estados: recibida, en verificación, en ejecución y respondida; se alerta al equipo antes del vencimiento, y si se rechaza se explica el motivo.',
      ].join('\n'),
    },
    {
      id: 'ex-verificacion-identidad',
      priority: 4,
      title: 'Verificación de identidad y localización de datos',
      source: 'Clase 5',
      group: T4,
      text: [
        'Antes de entregar, modificar o eliminar datos se verifica la identidad del solicitante, en forma proporcional al riesgo y pidiendo solo los datos necesarios.',
        'Puede apoyarse en una sesión autenticada reciente, un segundo factor o un canal de contacto ya registrado; si actúa un representante, se verifica su identidad y su facultad para actuar.',
        'El inventario de datos permite localizar la información en tablas, archivos adjuntos, réplicas, cachés, respaldos y sistemas de terceros, y un identificador único del titular relaciona sus registros.',
      ].join('\n'),
    },
    {
      id: 'ex-rectificacion-sistema',
      priority: 4,
      title: 'Rectificación en el sistema',
      source: 'Clase 5',
      group: T4,
      text: [
        'Si el titular puede editar el dato, el sistema valida el cambio; si requiere verificación o está restringido, el responsable tramita la corrección.',
        'La modificación se aplica a las copias pertinentes y se comunica a los terceros que recibieron el dato.',
        'El registro de auditoría guarda el valor anterior, el nuevo y el cambio.',
      ].join('\n'),
    },
    {
      id: 'ex-supresion',
      priority: 3,
      title: 'Supresión y conservación obligatoria',
      source: 'Clase 5',
      group: T4,
      text: [
        'Borrado lógico: el dato se marca como eliminado y permanece en la base de datos.',
        'Borrado físico: el dato se elimina de la base de datos, revisando antes sus relaciones con otras tablas.',
        'Propagación: la supresión debe alcanzar réplicas, cachés, archivos exportados y respaldos.',
        'Conservación obligatoria: si hay un deber de conservar el dato, su uso se restringe a esa obligación, se informa el motivo y se elimina al vencer el plazo.',
      ].join('\n'),
    },
    {
      id: 'ex-oposicion-bloqueo',
      priority: 4,
      title: 'Oposición y bloqueo en el sistema',
      source: 'Clase 5',
      group: T4,
      text: [
        'Oposición: el titular se excluye de un tratamiento específico; el sistema lo registra y lo consulta antes de ejecutar ese tratamiento.',
        'Bloqueo: el dato queda en estado restringido y solo se permite el tratamiento necesario; la restricción puede levantarse.',
      ].join('\n'),
    },
    {
      id: 'ex-evento-incidente-brecha',
      priority: 2,
      title: 'Evento, incidente y brecha',
      source: 'Clase 6',
      group: T5,
      text: [
        'Evento: cualquier hecho observable en el sistema.',
        'Incidente: evento que compromete la seguridad de la información.',
        'Brecha: incidente que afecta efectivamente a datos personales.',
      ].join('\n'),
    },
    {
      id: 'ex-tipos-brecha',
      priority: 2,
      title: 'Brecha de datos personales',
      source: 'Clase 4',
      group: T5,
      text: [
        'Incidente que provoca la pérdida, destrucción o alteración de datos personales, o su acceso o divulgación no autorizados.',
        'De confidencialidad: acceso o divulgación no autorizados.',
        'De integridad: alteración indebida de los datos.',
        'De disponibilidad: pérdida de acceso a los datos cuando se necesitan.',
      ].join('\n'),
    },
    {
      id: 'ex-respuesta-incidentes',
      priority: 2,
      title: 'Ciclo de respuesta a incidentes',
      source: 'Clase 4',
      group: T5,
      text: [
        'Preparación: definir el plan, los responsables, los contactos y los canales de comunicación.',
        'Detección y análisis: confirmar el incidente y determinar qué datos, sistemas y personas están afectados.',
        'Contención: limitar la propagación y el daño.',
        'Erradicación y recuperación: eliminar la causa, restaurar los sistemas y comprobar que funcionen.',
        'Notificación: informar a la autoridad y a los titulares afectados según corresponda.',
        'Lecciones aprendidas: documentar qué falló y qué cambios evitan que se repita.',
      ].join('\n'),
    },
    {
      id: 'ex-analisis-plan',
      priority: 3,
      title: 'Análisis del incidente y plan de respuesta',
      source: 'Clase 6',
      group: T5,
      text: [
        'El análisis determina cuándo comenzó el incidente, si sigue activo y cuál es el riesgo para las personas afectadas, sobre todo si hay datos sensibles o menores de edad, preservando la evidencia.',
        'El plan define cuándo declarar un incidente, cómo clasificar su gravedad, quién actúa en cada fase y quién lo reemplaza, y las medidas de contención para los escenarios más probables.',
      ].join('\n'),
    },
    {
      id: 'ex-logs',
      priority: 3,
      title: 'Logs, auditoría y monitoreo',
      source: 'Clases 4 y 6',
      group: T5,
      text: [
        'Log de aplicación: registra errores, tiempos de respuesta y otros eventos técnicos.',
        'Log de auditoría: permite reconstruir e investigar las operaciones sobre datos personales y aportar evidencia ante los titulares o la autoridad.',
        'Debe registrar solo lo necesario, excluir el contenido sensible, estar protegido contra alteraciones y tener un plazo de conservación.',
        'Monitoreo: usa los registros para detectar comportamientos anómalos, como intentos fallidos repetidos o accesos inusuales.',
      ].join('\n'),
    },
    {
      id: 'ex-alertas',
      priority: 4,
      title: 'Diseño de alertas',
      source: 'Clase 6',
      group: T5,
      text: [
        'Umbrales: ajustarlos al comportamiento habitual del sistema para reducir los falsos positivos.',
        'Severidad: priorizar según el posible impacto y la sensibilidad de los datos.',
        'Responsable y plazo: asignar quién revisa cada tipo de alerta y en cuánto tiempo.',
        'Pruebas: comprobar que la alerta se activa y llega al responsable.',
      ].join('\n'),
    },
  ] satisfies Card[]
)
  .map((card) => ({ ...card, exam: 3 }))
  .sort((a, b) => a.priority - b.priority)

export const SEED_CARDS: Card[] = [...EXAM_1_CARDS, ...EXAM_2_CARDS, ...EXAM_3_CARDS]

export interface Exam {
  n: number
  name: string
  topic: string
}

/** newest first: it is the one selected until the user picks another */
export const EXAMS: Exam[] = [
  { n: 3, name: 'Examen', topic: 'Evaluación, Ley 21.719 y teoría técnica' },
  { n: 2, name: 'Certamen 2', topic: 'Ley 21.719, sanciones y multas' },
  { n: 1, name: 'Certamen 1', topic: 'Ley 19.628 y bases de la ley nueva' },
]

export const LATEST_EXAM = EXAMS[0].n

const seedById = new Map(SEED_CARDS.map((c) => [c.id, c]))

/** Built-in cards answer from the source, so a copy saved before a change still lands where it belongs. */
export function examOf(card: Card): number {
  return seedById.get(card.id)?.exam ?? card.exam ?? 1
}

export function priorityOf(card: Card): Priority | undefined {
  return seedById.get(card.id)?.priority ?? card.priority
}
