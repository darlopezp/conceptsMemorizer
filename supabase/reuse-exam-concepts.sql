-- Cambia las preguntas de la evaluación del examen por los conceptos de los certámenes 1 y 2 que las
-- responden, en una base que ya tenía add-final-exam.sql aplicado.
-- Pegar completo en el SQL Editor de Supabase y ejecutar una vez. En una base nueva basta con schema.sql.

-- las respuestas redactadas salen de la app: sus puntajes dejan de contar en el ranking
delete from scores where card_id in (
  'ex-sensibles-proteccion', 'ex-responsable', 'ex-geolocalizacion', 'ex-biometricos',
  'ex-infracciones-sanciones', 'ex-atenuantes-criterio'
);
delete from base_cards where id in (
  'ex-sensibles-proteccion', 'ex-responsable', 'ex-geolocalizacion', 'ex-biometricos',
  'ex-infracciones-sanciones', 'ex-atenuantes-criterio'
);

-- los conceptos que las reemplazan (src/data/seed.ts)
insert into base_cards (id, exam)
select id, 3 from unnest(array[
  'ex-c1p1-fuentes-tratamiento', 'ex-c1p1-caracteristicas-consentimiento', 'ex-c1p2-derecho-informacion',
  'ex-c1p3-derecho-modificacion', 'ex-c1p3-derechos-caracteristicas', 'ex-c1p4-deber-secreto',
  'ex-c1p5-dato-personal-19628', 'ex-c1p6-ley-sin-dientes', 'ex-c2p1-dato-sensible-ppt',
  'ex-c2p2-responsable-ppt', 'ex-c2p3-geolocalizacion', 'ex-c2p3-geolocalizacion-requisitos',
  'ex-c2p4-biometricos', 'ex-c2p5-categorias-infraccion', 'ex-c2p6-atenuantes-agravantes',
  'ex-c2p6-criterio-agencia'
]) as id
on conflict (id) do update set exam = excluded.exam;
