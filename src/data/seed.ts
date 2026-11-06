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

export const SEED_CARDS: Card[] = [...EXAM_1_CARDS, ...EXAM_2_CARDS]

export interface Exam {
  n: number
  name: string
  topic: string
}

/** newest first: it is the one selected until the user picks another */
export const EXAMS: Exam[] = [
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
