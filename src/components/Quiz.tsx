import { useCallback, useEffect, useState } from 'react'
import type { QuizQuestion } from '../data/quiz'
import { CategoryBadge } from './CategoryBadge'
import { Kbd } from './Home'

export interface Answer {
  question: QuizQuestion
  selected: number
  correct: boolean
}

interface Props {
  series: QuizQuestion[]
  onFinish: (answers: Answer[]) => void
  onQuit: () => void
}

const LETTERS = ['A', 'B', 'C', 'D']

export function Quiz({ series, onFinish, onQuit }: Props) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [validated, setValidated] = useState(false)
  const [answers, setAnswers] = useState<Answer[]>([])

  const question = series[index]
  const isLast = index === series.length - 1
  const score = answers.filter((a) => a.correct).length
  const isCorrect = validated && selected === question.correctIndex

  const validate = useCallback(() => {
    if (selected === null || validated) return
    setValidated(true)
    setAnswers((prev) => [...prev, { question, selected, correct: selected === question.correctIndex }])
  }, [selected, validated, question])

  const next = useCallback(() => {
    if (!validated) return
    if (isLast) {
      onFinish(answers)
      return
    }
    setIndex((i) => i + 1)
    setSelected(null)
    setValidated(false)
  }, [validated, isLast, answers, onFinish])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      const n = ['1', '2', '3', '4'].indexOf(k)
      const l = ['a', 'b', 'c', 'd'].indexOf(k)
      const pick = n >= 0 ? n : l
      if (pick >= 0 && !validated) setSelected(pick)
      if (e.key === 'Enter') {
        e.preventDefault()
        if (validated) next()
        else validate()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [validated, next, validate])

  const optionClass = (i: number) => {
    const base =
      'group relative flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition duration-200 sm:p-5'
    if (!validated) {
      return selected === i
        ? `${base} border-violet-400/70 bg-violet-500/15 shadow-[0_0_0_4px] shadow-violet-500/15`
        : `${base} border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07] cursor-pointer`
    }
    if (i === question.correctIndex) {
      return `${base} border-emerald-400/80 bg-emerald-500/15 shadow-[0_0_0_4px] shadow-emerald-500/15 animate-pop`
    }
    if (i === selected) {
      return `${base} border-red-400/80 bg-red-500/15 shadow-[0_0_0_4px] shadow-red-500/15 animate-shake`
    }
    return `${base} border-red-400/25 bg-red-500/[0.05] opacity-70`
  }

  const letterClass = (i: number) => {
    const base = 'grid h-8 w-8 shrink-0 place-items-center rounded-lg font-display text-sm font-bold transition'
    if (!validated) {
      return selected === i ? `${base} bg-violet-400 text-ink` : `${base} bg-white/10 text-white/70 group-hover:bg-white/15`
    }
    if (i === question.correctIndex) return `${base} bg-emerald-400 text-ink`
    if (i === selected) return `${base} bg-red-400 text-ink`
    return `${base} bg-red-400/15 text-red-200/70`
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col px-5 py-6 sm:py-10">
      {/* En-tête : progression */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={onQuit}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          ← Quitter
        </button>
        <div className="flex items-center gap-3 text-sm">
          <span className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 font-display font-semibold text-emerald-200">
            ✓ {score}
          </span>
          <span className="font-display font-semibold text-white/80">
            {index + 1}
            <span className="text-white/40"> / {series.length}</span>
          </span>
        </div>
      </div>

      <div className="mt-5 flex gap-1">
        {series.map((_, i) => {
          const a = answers[i]
          const color = a ? (a.correct ? 'bg-emerald-400' : 'bg-red-400') : i === index ? 'bg-white/60' : 'bg-white/10'
          return <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${color}`} />
        })}
      </div>

      {/* Carte question */}
      <div key={question.key} className="animate-rise mt-8">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge cat={question.cat} />
          <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-white/50 ring-1 ring-white/10 ring-inset">
            Fiche{question.nums.length > 1 ? 's' : ''} n° {question.nums.join(', ')}
          </span>
        </div>

        {question.exam && question.exam !== question.q && (
          <p className="mt-5 border-l-2 border-white/15 pl-3 text-sm text-white/50 italic">
            À l’examen : « {question.exam} »
          </p>
        )}

        <h2 className="mt-4 font-display text-2xl leading-snug font-semibold sm:text-3xl">{question.q}</h2>

        <div className="mt-7 flex flex-col gap-3">
          {question.options.map((opt, i) => (
            <button key={i} disabled={validated} onClick={() => setSelected(i)} className={optionClass(i)}>
              <span className={letterClass(i)}>{LETTERS[i]}</span>
              <span className="pt-1 text-[15px] leading-relaxed text-white/90 sm:text-base">{opt}</span>
              {validated && i === question.correctIndex && <Icon type="ok" />}
              {validated && i === selected && i !== question.correctIndex && <Icon type="ko" />}
            </button>
          ))}
        </div>

        {/* Feedback */}
        {validated && (
          <div
            className={`animate-rise mt-6 rounded-2xl border p-5 ${
              isCorrect ? 'border-emerald-400/30 bg-emerald-500/10' : 'border-red-400/30 bg-red-500/10'
            }`}
          >
            <p className={`font-display font-semibold ${isCorrect ? 'text-emerald-200' : 'text-red-200'}`}>
              {isCorrect ? 'Bonne réponse !' : 'Mauvaise réponse'}
            </p>
            {!isCorrect && (
              <p className="mt-1 text-sm text-white/75">
                La bonne réponse : <span className="text-emerald-200">{question.a}</span>
              </p>
            )}
            {question.note && <p className="mt-2 text-sm text-white/55">ℹ️ {question.note}</p>}
          </div>
        )}
      </div>

      {/* Action */}
      <div className="sticky bottom-0 mt-8 -mx-5 bg-gradient-to-t from-ink via-ink/95 to-transparent px-5 pt-6 pb-5">
        {!validated ? (
          <button
            onClick={validate}
            disabled={selected === null}
            className="w-full rounded-2xl bg-white py-4 font-display text-lg font-semibold text-ink transition hover:bg-white/90 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/30"
          >
            Valider
          </button>
        ) : (
          <button
            onClick={next}
            className="w-full rounded-2xl bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-300 py-4 font-display text-lg font-semibold text-ink transition hover:brightness-110 active:scale-[0.99]"
          >
            {isLast ? 'Voir mes résultats' : 'Question suivante →'}
          </button>
        )}
        <p className="mt-3 hidden text-center text-xs text-white/30 sm:block">
          <Kbd>1</Kbd>–<Kbd>4</Kbd> choisir · <Kbd>Entrée</Kbd> {validated ? 'continuer' : 'valider'}
        </p>
      </div>
    </div>
  )
}

function Icon({ type }: { type: 'ok' | 'ko' }) {
  return (
    <span
      className={`ml-auto grid h-7 w-7 shrink-0 place-items-center self-center rounded-full ${
        type === 'ok' ? 'bg-emerald-400 text-ink' : 'bg-red-400 text-ink'
      }`}
    >
      {type === 'ok' ? (
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
        </svg>
      ) : (
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path d="M5.3 5.3a1 1 0 0 1 1.4 0L10 8.6l3.3-3.3a1 1 0 1 1 1.4 1.4L11.4 10l3.3 3.3a1 1 0 0 1-1.4 1.4L10 11.4l-3.3 3.3a1 1 0 0 1-1.4-1.4L8.6 10 5.3 6.7a1 1 0 0 1 0-1.4Z" />
        </svg>
      )}
    </span>
  )
}
