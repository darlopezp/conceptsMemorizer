-- Agrega el examen (evaluación 3) a una base que ya tenía add-exams.sql aplicado.
-- Pegar completo en el SQL Editor de Supabase y ejecutar una vez. En una base nueva basta con schema.sql.

-- tarjetas predefinidas del examen (src/data/seed.ts): cuentan para su propio ranking global
insert into base_cards (id, exam)
select id, 3 from unnest(array[
  'ex-sensibles-proteccion', 'ex-responsable', 'ex-geolocalizacion', 'ex-biometricos',
  'ex-infracciones-sanciones', 'ex-atenuantes-criterio', 'ex-conceptos-seguridad', 'ex-triada-cia',
  'ex-autenticacion-no-repudio', 'ex-factores-brecha', 'ex-datos-en-software', 'ex-cifrado',
  'ex-estados-dato', 'ex-tipos-cifrado', 'ex-cifrado-hash-token', 'ex-gestion-llaves', 'ex-eleccion-tecnica',
  'ex-privacidad-diseno', 'ex-principios-privacidad', 'ex-minimizacion', 'ex-seudo-anonimizacion',
  'ex-control-acceso', 'ex-consentimiento-sistema', 'ex-arco', 'ex-gestion-solicitud',
  'ex-verificacion-identidad', 'ex-rectificacion-sistema', 'ex-supresion', 'ex-oposicion-bloqueo',
  'ex-evento-incidente-brecha', 'ex-tipos-brecha', 'ex-respuesta-incidentes', 'ex-analisis-plan', 'ex-logs',
  'ex-alertas'
]) as id
on conflict (id) do update set exam = excluded.exam;
