import { describe, expect, it } from 'vitest'
import { EXAM_1_CARDS, EXAM_2_CARDS, EXAM_3_CARDS, examOf, priorityOf, RETIRED_SEEDS, SEED_CARDS } from '../data/seed'
import { advance, applyPass, freshProgress, judge, statusOf } from './progress'
import { accuracyOf, bestStreak, dailySeries, totalsOf, wpmOf } from './stats'
import { createSession, eventBetween, reveal, typeChar, type Session } from './session'
import { inScope, load } from './store'
import { hiddenWords, hintFor, splitFragments, type Level } from './text'

function typeAll(s: Session, text: string): Session {
  return [...text].reduce((acc, c) => typeChar(acc, c, 1000), s)
}

describe('splitFragments', () => {
  it('keeps the full text and never produces tiny or huge fragments', () => {
    for (const card of SEED_CARDS) {
      const frags = splitFragments(card.text)
      expect(frags.map((f) => f.text).join(' ')).toBe(card.text.replace(/\n+/g, ' '))
      for (const f of frags) expect(f.words.length).toBeLessThanOrEqual(21)
    }
  })

  it('does not cut after abbreviations', () => {
    const frags = splitFragments('uno dos tres cuatro cinco (art. 19 N° 12 de la Constitución) y algo más.')
    expect(frags).toHaveLength(1)
  })

  it('starts a fragment on every source line', () => {
    const frags = splitFragments('Primera línea corta.\nSegunda línea corta.')
    expect(frags.map((f) => f.breakBefore)).toEqual([false, true])
  })
})

describe('hints', () => {
  const [frag] = splitFragments('una operación produce el mismo resultado')
  const render = (level: Level, hidden = new Set<number>()) =>
    frag.chars.map((c) => ({ show: c.ch, slot: '_', none: '' })[hintFor(c, level, hidden, false)]).join('')

  it('removes help level by level', () => {
    expect(render(1)).toBe('una operación produce el mismo resultado')
    expect(render(4)).toBe('u__ o________ p______ e_ m____ r________')
    expect(render(5)).toBe('___ _________ _______ __ _____ _________')
    expect(render(6)).toBe('')
  })

  it('hides meaningful words before connectors', () => {
    const hidden = hiddenWords(frag, 2, 7)
    expect(hidden.size).toBe(2)
    for (const w of hidden) expect(['operación', 'produce', 'resultado', 'mismo']).toContain(frag.words[w])
  })
})

describe('session', () => {
  it('fills punctuation and ignores accents and case', () => {
    const s = typeAll(createSession('Solo la ley, o el título.', [6], 1, false), 'solo la ley o el titulo')
    expect(s.done).toBe(true)
    expect(s.results[0]).toMatchObject({ errors: 0, revealed: 0 })
  })

  it('requires accents in strict mode', () => {
    const s = typeAll(createSession('título', [1], 1, true), 'ti')
    expect(s.done).toBe(false)
    expect(s.wordErrors[0][0]).toBe(1)
  })

  it('reveals the word after three misses and counts it as help', () => {
    let s = createSession('la ley', [5], 1, false)
    s = typeAll(s, 'la xxx')
    expect(s.revealed[0]).toEqual([false, true])
    s = typeAll(s, 'ley')
    expect(s.results[0]).toMatchObject({ errors: 3, revealed: 1 })
  })

  it('does not count a reveal when the word is already visible', () => {
    const s = reveal(createSession('la ley', [1], 1, false))
    expect(s.revealed[0]).toEqual([false, false])
  })

  it('accepts an optional space between fragments', () => {
    const text = 'Primera línea corta.\nSegunda línea corta.'
    const s = typeAll(createSession(text, [1, 1], 1, false), 'primera linea corta segunda linea corta')
    expect(s.done).toBe(true)
    expect(s.results).toHaveLength(2)
  })

  it('names what happened on each key', () => {
    const events = (s: Session, text: string) =>
      [...text].map((c) => {
        const next = typeChar(s, c, 1000)
        const event = eventBetween(s, next)
        s = next
        return event
      })
    const text = 'Primera línea corta.\nSegunda línea corta.'
    // a copied word is just keys, a miss is an error, the last key of the pass is left to the view
    expect(events(createSession(text, [1, 1], 1, false), 'prx')).toEqual(['key', 'key', 'error'])
    expect(events(createSession(text, [1, 1], 1, false), 'primera linea corta').at(-1)).toBe('fragment')
    expect(events(createSession('la ley', [5], 1, false), 'la xxxley')).toEqual(
      ['key', 'word', 'key', 'error', 'error', 'reveal', 'key', 'key', null],
    )
    const idle = createSession('la ley', [1], 1, false)
    expect(eventBetween(idle, reveal(idle))).toBeNull()
  })
})

describe('progression', () => {
  const clean = { typeable: 40, errors: 0, words: 8, revealed: 0 }

  it('judges a fragment', () => {
    expect(judge(clean)).toBe('up')
    expect(judge({ ...clean, errors: 4 })).toBe('stay')
    expect(judge({ ...clean, revealed: 1 })).toBe('stay')
    expect(judge({ ...clean, errors: 12 })).toBe('down')
    expect(judge({ ...clean, revealed: 3 })).toBe('down')
  })

  it('asks for two clean passes from level 4 on', () => {
    expect(advance({ level: 3, streak: 0 }, 'up')).toEqual({ level: 4, streak: 0 })
    expect(advance({ level: 4, streak: 0 }, 'up')).toEqual({ level: 4, streak: 1 })
    expect(advance({ level: 4, streak: 1 }, 'up')).toEqual({ level: 5, streak: 0 })
    expect(advance({ level: 6, streak: 0 }, 'down')).toEqual({ level: 4, streak: 0 })
  })

  it('schedules a review once the whole card is recalled', () => {
    const now = Date.UTC(2026, 9, 12)
    let p = freshProgress('x', 2, 6)
    const first = applyPass(p, [clean, clean], now)
    expect(first.mastered).toBe(true)
    expect(statusOf(first.progress, now)).toBe('resting')
    expect(statusOf(first.progress, now + 2 * 86400000)).toBe('due')
    p = applyPass(first.progress, [clean, { ...clean, errors: 20 }], now).progress
    expect(p.due).toBeNull()
    expect(p.frags.map((f) => f.level)).toEqual([6, 4])
  })

  it('adds up what was typed, missed and timed across passes', () => {
    const first = applyPass(freshProgress('x', 1), [clean], 0, 30000).progress
    const second = applyPass(first, [{ ...clean, errors: 4 }], 0, 20000).progress
    expect(second).toMatchObject({ typed: clean.typeable * 2, errors: 4, ms: 50000 })
  })
})

describe('stats', () => {
  const now = new Date(2026, 9, 13, 18).getTime()

  it('averages speed and accuracy over everything typed', () => {
    const totals = totalsOf([
      { ...freshProgress('a', 1), passes: 2, typed: 300, errors: 10, ms: 60000 },
      { ...freshProgress('b', 1), passes: 1, typed: 200, errors: 0, ms: 60000 },
      freshProgress('c', 1),
    ])
    expect(totals).toEqual({ passes: 3, typed: 500, errors: 10, ms: 120000 })
    expect(wpmOf(totals)).toBe(50)
    expect(accuracyOf(totals)).toBeCloseTo(500 / 510)
    expect(wpmOf(freshProgress('c', 1))).toBeNull()
    expect(accuracyOf(freshProgress('c', 1))).toBeNull()
  })

  it('lays the days out up to today and finds the longest streak', () => {
    const days = { '2026-10-13': 2, '2026-10-10': 1, '2026-10-09': 4, '2026-10-08': 1 }
    const series = dailySeries(days, now, 3)
    expect(series.map((p) => p.passes)).toEqual([1, 4, 1, 0, 0, 2])
    expect(bestStreak(series)).toBe(3)
    expect(dailySeries({}, now, 30)).toHaveLength(30)
  })
})

describe('certámenes', () => {
  it('gives every built-in card its own id and every certamen 2 and examen card a priority', () => {
    expect(new Set(SEED_CARDS.map((c) => c.id)).size).toBe(SEED_CARDS.length)
    for (const card of [...EXAM_2_CARDS, ...EXAM_3_CARDS]) expect(priorityOf(card)).toBeDefined()
    expect(EXAM_3_CARDS.every((c) => examOf(c) === 3)).toBe(true)
  })

  it('keeps cards saved before the second certamen in the first, even a stale copy of a built-in one', () => {
    expect(examOf({ id: 'card-x', title: 't', source: '', group: 'g', text: 'x' })).toBe(1)
    expect(examOf({ ...EXAM_2_CARDS[0], exam: undefined })).toBe(2)
  })

  it('answers the questions of each certamen with its concepts, word for word', () => {
    const concepts = [...EXAM_1_CARDS, ...EXAM_2_CARDS].flatMap((c) => [c.text, ...c.text.split('\n')])
    const questions = EXAM_3_CARDS.filter((c) => c.group.startsWith('Preguntas del certamen'))
    expect(questions.filter((c) => c.group === 'Preguntas del certamen 1')).toHaveLength(8)
    for (const card of questions.filter((c) => c.id !== 'ex-c2p4-biometricos')) {
      expect(concepts).toContain(card.text)
    }
    expect(SEED_CARDS.some((c) => RETIRED_SEEDS.includes(c.id))).toBe(false)
  })

  it('trains only the chosen certamen', () => {
    const scope = { kind: 'exam', exam: 2 } as const
    expect(EXAM_2_CARDS.every((c) => inScope(c, scope))).toBe(true)
    expect(EXAM_1_CARDS.some((c) => inScope(c, scope))).toBe(false)
    const group = EXAM_1_CARDS[0].group
    expect(inScope({ ...EXAM_1_CARDS[0], id: 'mine', exam: 2 }, { kind: 'group', exam: 1, group })).toBe(false)
  })
})

describe('saves from before the second certamen', () => {
  const restore = (save: object) => {
    ;(globalThis as { localStorage?: unknown }).localStorage = { getItem: () => JSON.stringify(save) }
    return load()
  }

  it('brings in the new cards once, keeping progress and the cards that were deleted on purpose', () => {
    const progress = { 'dato-personal-21719': { passes: 3 } }
    const first = restore({ cards: EXAM_1_CARDS.filter((c) => c.id !== 'encargado-ppt'), progress })
    expect(first.cards.map((c) => c.id)).toEqual([
      ...EXAM_1_CARDS.filter((c) => c.id !== 'encargado-ppt').map((c) => c.id),
      ...EXAM_2_CARDS.map((c) => c.id),
      ...EXAM_3_CARDS.map((c) => c.id),
    ])
    expect(first.progress).toEqual(progress)
    expect(first.exam).toBe(3)

    const later = restore({ ...first, cards: first.cards.filter((c) => c.id !== EXAM_2_CARDS[0].id), exam: 1 })
    expect(later.cards.some((c) => c.id === EXAM_2_CARDS[0].id)).toBe(false)
    expect(later.exam).toBe(1)
  })

  it('opens the examen once when its cards arrive, then keeps the choice', () => {
    const known = [...EXAM_1_CARDS, ...EXAM_2_CARDS].map((c) => c.id)
    const arrived = restore({ cards: [...EXAM_1_CARDS, ...EXAM_2_CARDS], knownSeeds: known, exam: 2 })
    expect(arrived.exam).toBe(3)
    expect(arrived.cards.filter((c) => examOf(c) === 3)).toHaveLength(EXAM_3_CARDS.length)
    expect(restore({ ...arrived, exam: 2 }).exam).toBe(2)
  })

  it('drops the retired cards and brings in their replacements without changing the chosen certamen', () => {
    const retired = { ...EXAM_3_CARDS[0], id: RETIRED_SEEDS[0] }
    const current = SEED_CARDS.filter((c) => !/^ex-c\dp/.test(c.id))
    const save = { cards: [...current, retired], knownSeeds: [...current.map((c) => c.id), retired.id], exam: 2 }
    const after = restore(save)
    expect(after.cards.some((c) => c.id === retired.id)).toBe(false)
    expect(after.cards.map((c) => c.id).sort()).toEqual(SEED_CARDS.map((c) => c.id).sort())
    expect(after.exam).toBe(2)
  })
})
