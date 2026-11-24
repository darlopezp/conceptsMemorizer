import { useEffect, useMemo } from 'react'
import { EXAMS, examOf, PRIORITY_NAMES, priorityOf, type Card, type Priority } from '../data/seed'
import {
  cardLevel,
  dayKey,
  dayStreak,
  daysUntil,
  mastery,
  statusOf,
  type CardProgress,
  type CardStatus,
} from '../lib/progress'
import type { Boards } from '../lib/challenge'
import { ONLINE } from '../lib/online'
import { accuracyOf, totalsOf, wpmOf } from '../lib/stats'
import { missingSeedCards, pickNext, progressFor, type AppState, type Scope, type Settings } from '../lib/store'
import { LEVEL_HELP, LEVEL_NAMES, type Level } from '../lib/text'
import { Challenge } from './Challenge'
import { FragBars } from './FragBars'
import { ArrowRightIcon, ClockIcon, FlameIcon, PauseIcon, PencilIcon, PlayIcon, PlusIcon } from './icons'
import { MarkerCycle } from './MarkerCycle'
import { percentText } from './Profile'
import { SettingsPanel } from './SettingsPanel'

const LADDER: { level: Level; sample: string }[] = [
  { level: 1, sample: 'el dato personal' },
  { level: 2, sample: 'el dato ________' },
  { level: 3, sample: 'el ____ ________' },
  { level: 4, sample: 'e_ d___ p_______' },
  { level: 5, sample: '__ ____ ________' },
  { level: 6, sample: '' },
]

interface Props {
  state: AppState
  onTrain: (scope: Scope) => void
  onProfile: () => void
  onEdit: (card: Card | null) => void
  onTogglePaused: (id: string) => void
  onSettings: (patch: Partial<Settings>) => void
  onExam: (exam: number) => void
  onRestore: () => void
  boards: Boards | null
  challengeError: string | null
  onJoin: (nick: string, password: string) => Promise<boolean>
  onLeave: () => void
  locked: boolean
}

/** Signal bars: the likelier a card is to come up in the exam, the more of them are lit. */
function PriorityTag({ priority }: { priority: Priority }) {
  const name = PRIORITY_NAMES[priority]
  return (
    <span className={`tag prio prio--${priority}`} title={`Probabilidad de salir en la prueba: ${name.toLowerCase()}`}>
      <span className="prio__bars" aria-hidden="true">
        {[1, 2, 3, 4].map((bar) => (
          <i key={bar} className={bar <= 5 - priority ? 'is-on' : ''} />
        ))}
      </span>
      <span className="sr-only">Prioridad </span>
      {name}
    </span>
  )
}

const byPriority = (a: { card: Card }, b: { card: Card }) => (priorityOf(a.card) ?? 9) - (priorityOf(b.card) ?? 9)

function statusLabel(status: CardStatus, p: CardProgress, now: number): string {
  if (status === 'new') return 'Nueva'
  if (status === 'due') return 'Toca repasar'
  if (status === 'resting') {
    const days = daysUntil(p.due!, now)
    return `Repaso en ${days} ${days === 1 ? 'día' : 'días'}`
  }
  const level = cardLevel(p)
  return `Nivel ${level} · ${LEVEL_NAMES[level]}`
}

export function Home({
  state,
  onTrain,
  onProfile,
  onEdit,
  onTogglePaused,
  onSettings,
  onExam,
  onRestore,
  boards,
  challengeError,
  onJoin,
  onLeave,
  locked,
}: Props) {
  const now = Date.now()
  const rows = useMemo(
    () =>
      state.cards.map((card) => {
        const progress = progressFor(state, card)
        return { card, progress, status: statusOf(progress, now) }
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state],
  )
  const exam = state.exam
  const scope: Scope = { kind: 'exam', exam }
  const examRows = rows.filter((r) => examOf(r.card) === exam)
  const groups = useMemo(() => {
    const map = new Map<string, typeof rows>()
    for (const row of rows) {
      if (row.card.author || examOf(row.card) !== exam) continue
      map.set(row.card.group, [...(map.get(row.card.group) ?? []), row])
    }
    return [...map.entries()].map(([group, items]) => [group, items.sort(byPriority)] as const)
  }, [rows, exam])
  const community = examRows.filter((r) => r.card.author).sort(byPriority)
  const me = state.player?.nick

  const exams = EXAMS.map((e) => {
    const own = rows.filter((r) => examOf(r.card) === e.n && !r.card.paused)
    return {
      ...e,
      mastery: own.length ? own.reduce((acc, r) => acc + mastery(r.progress), 0) / own.length : 0,
      due: own.filter((r) => r.status === 'due').length,
    }
  })

  const active = examRows.filter((r) => !r.card.paused)
  const overall = active.length ? active.reduce((acc, r) => acc + mastery(r.progress), 0) / active.length : 0
  const dueCount = active.filter((r) => r.status === 'due').length
  const masteredCount = active.filter((r) => r.progress.due !== null).length
  const streak = dayStreak(state.days, now)
  const missing = missingSeedCards(state)
  const today = state.days[dayKey(now)] ?? 0
  const totals = totalsOf(examRows.map((r) => r.progress))
  const wpm = wpmOf(totals)
  const accuracy = accuracyOf(totals)
  const next = pickNext(state, scope, now)
  const nextRow = rows.find((r) => r.card.id === next?.id)

  useEffect(() => {
    if (locked) return
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if (e.key === 'Enter' && tag !== 'BUTTON' && tag !== 'INPUT' && tag !== 'TEXTAREA') onTrain({ kind: 'exam', exam })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [locked, onTrain, exam])

  const deck = (items: typeof rows) => (
    <ul className="deck">
      {items.map(({ card, progress, status }) => (
        <li key={card.id} className={`row is-${status} ${card.paused ? 'is-paused' : ''}`}>
          <button className="row__main" onClick={() => onTrain({ kind: 'card', id: card.id })}>
            <span className="row__title">
              {card.title}
              {card.source && <span className="tag">{card.source}</span>}
              {priorityOf(card) && <PriorityTag priority={priorityOf(card)!} />}
              {card.author && <span className="tag tag--author">por {card.author}</span>}
            </span>
            <FragBars frags={progress.frags} done={progress.due !== null} />
            <span className="row__status">
              {status === 'due' && <ClockIcon size={14} />}
              {card.paused ? 'En pausa' : statusLabel(status, progress, now)}
            </span>
          </button>
          <button
            className="icon-btn"
            onClick={() => onTogglePaused(card.id)}
            aria-pressed={!!card.paused}
            aria-label={card.paused ? `Reanudar ${card.title}` : `Pausar ${card.title}`}
            title={card.paused ? 'Reanudar: vuelve a aparecer al entrenar' : 'Pausar: no aparece al entrenar'}
          >
            {card.paused ? <PlayIcon size={16} /> : <PauseIcon size={16} />}
          </button>
          {!card.author || card.author === me ? (
            <button
              className="icon-btn"
              onClick={() => onEdit(card)}
              aria-label={`Editar ${card.title}`}
              title="Editar"
            >
              <PencilIcon size={16} />
            </button>
          ) : (
            <span className="row__gap" />
          )}
        </li>
      ))}
    </ul>
  )

  return (
    <div className="home">
      <nav className="nav">
        <span className="wordmark">
          Literal<i aria-hidden="true" />
        </span>
        <div className="nav__right">
          <span className={`pill ${streak ? 'is-lit' : ''}`} title="Días seguidos practicando">
            <FlameIcon size={16} />
            {streak} {streak === 1 ? 'día' : 'días'}
          </span>
          <button className="btn" onClick={() => onEdit(null)}>
            <PlusIcon size={16} /> Nueva tarjeta
          </button>
        </div>
      </nav>

      <header className="hero">
        <h1>
          Memoriza <MarkerCycle words={['definiciones', 'artículos', 'principios', 'conceptos']} />
          <br />
          letra por letra.
        </h1>
        <p className="hero__sub">
          Primero copias el texto. Después las ayudas van desapareciendo hasta que lo escribes solo con el título.
        </p>

        <div className="exams" role="group" aria-label="Elegir evaluación">
          {exams.map((e) => (
            <button
              key={e.n}
              type="button"
              className={`exam ${e.n === exam ? 'is-active' : ''}`}
              aria-pressed={e.n === exam}
              onClick={() => onExam(e.n)}
            >
              <span className="exam__name">{e.name}</span>
              <span className="exam__pct">
                {Math.round(e.mastery * 100)}
                <small>%</small>
              </span>
              <span className="exam__topic">{e.topic}</span>
              {e.due > 0 && (
                <span className="exam__due">
                  <ClockIcon size={12} /> {e.due} para repasar
                </span>
              )}
              <span className="meter" aria-hidden="true">
                <i style={{ transform: `scaleX(${e.mastery})` }} />
              </span>
            </button>
          ))}
        </div>

        <div className="hero__cta">
          <button className="btn btn--primary btn--big" onClick={() => onTrain(scope)} disabled={!next}>
            <PlayIcon size={18} /> Entrenar <kbd>Enter</kbd>
          </button>
          {nextRow && (
            <p className="hero__next">
              Sigue: <strong>{nextRow.card.title}</strong>
              <span>{statusLabel(nextRow.status, nextRow.progress, now)}</span>
            </p>
          )}
        </div>

        <div className="stats__head">
          <h2>Tu progreso en el {EXAMS.find((e) => e.n === exam)?.name.toLowerCase()}</h2>
          <button className="btn btn--quiet" onClick={onProfile}>
            Ver perfil <ArrowRightIcon size={16} />
          </button>
        </div>
        <dl className="stats">
          <div>
            <dt>Dominio</dt>
            <dd>{Math.round(overall * 100)}%</dd>
            <span className="meter" aria-hidden="true">
              <i style={{ transform: `scaleX(${overall})` }} />
            </span>
          </div>
          <div>
            <dt>De memoria</dt>
            <dd>
              {masteredCount}
              <small>/{active.length}</small>
            </dd>
          </div>
          <div>
            <dt>Para repasar</dt>
            <dd>{dueCount}</dd>
          </div>
          <div>
            <dt>Pasadas hoy</dt>
            <dd>{today}</dd>
          </div>
          <div>
            <dt>Velocidad</dt>
            <dd>
              {wpm ?? '–'}
              <small> ppm</small>
            </dd>
          </div>
          <div>
            <dt>Precisión</dt>
            <dd>
              {accuracy === null ? '–' : percentText(accuracy)}
              <small>%</small>
            </dd>
          </div>
        </dl>
      </header>

      {ONLINE && <Challenge exam={exam} player={state.player} boards={boards} error={challengeError} onJoin={onJoin} onLeave={onLeave} />}

      <section className="ladder" aria-label="Los seis niveles">
        {LADDER.map(({ level, sample }) => (
          <div key={level} className="ladder__step">
            <span className="ladder__n">{level}</span>
            <strong>{LEVEL_NAMES[level]}</strong>
            <code aria-hidden="true">{sample || ' '}</code>
            <p>{LEVEL_HELP[level]}</p>
          </div>
        ))}
      </section>

      {groups.map(([group, items]) => (
        <section key={group} className="group">
          <header className="group__head">
            <h2>{group}</h2>
            <button className="btn btn--quiet" onClick={() => onTrain({ kind: 'group', exam, group })}>
              <PlayIcon size={14} /> Entrenar grupo
            </button>
          </header>
          {deck(items)}
        </section>
      ))}

      {community.length > 0 && (
        <section className="group">
          <header className="group__head">
            <h2>Comunidad</h2>
            <span className="group__hint">Reanuda las que quieras sumar a tu entrenamiento</span>
          </header>
          {deck(community)}
        </section>
      )}

      <footer className="home__foot">
        <span>El progreso se guarda en este navegador.</span>
        {missing.length > 0 && (
          <button className="btn" onClick={onRestore} title={missing.map((c) => `${c.title} (${c.source})`).join(', ')}>
            Restaurar {missing.length} {missing.length === 1 ? 'tarjeta borrada' : 'tarjetas borradas'}
          </button>
        )}
      </footer>

      <SettingsPanel settings={state.settings} onSettings={onSettings} />
    </div>
  )
}
