import { SITE } from '../config'
import { formatDates } from '../lib/dates'
import Icon from './Icon'
import ImageSlot from './ImageSlot'
import Reveal from './Reveal'

export default function Closing() {
  const { short } = formatDates(SITE.weddingDate, SITE.locale)

  return (
    <section
      id="do-zobaczenia"
      aria-labelledby="closing-title"
      className="relative grid place-items-center overflow-hidden bg-linear-to-b from-paper-blue to-paper-dusk px-8 pt-26 pb-30 text-center text-ink target:min-h-dvh sm:px-12 md:py-28"
    >
      <svg
        aria-hidden="true"
        className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-[clamp(50px,13vw,150px)] h-auto text-sage pointer-events-none"
        style={{
          opacity: 0.28,
          aspectRatio: '68 / 148',
          transformOrigin: 'center',
          animation: 'sway 9s ease-in-out infinite',
        }}
      >
        <use href="#sprig" />
      </svg>
      <svg
        aria-hidden="true"
        className="absolute top-1/2 -right-1.5 -translate-y-1/2 -scale-x-100 w-[clamp(50px,13vw,150px)] h-auto text-sage pointer-events-none"
        style={{
          opacity: 0.28,
          aspectRatio: '68 / 148',
          transformOrigin: 'center',
          animation: 'sway 10s ease-in-out infinite',
        }}
      >
        <use href="#sprig" />
      </svg>

      <Reveal className="relative z-[2] grid w-full max-w-[880px] items-center gap-[clamp(24px,6vw,72px)] md:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
        <div className="md:col-start-2 md:row-start-1">
          <h2
            id="closing-title"
            className="font-sans uppercase tracking-[.36em] text-[clamp(11px,1.5vw,13px)] font-medium text-gold-ink m-0 mb-[.6em]"
          >
            Do zobaczenia!
          </h2>
          <p className="font-serif font-medium text-[clamp(40px,5.5vw,76px)] leading-none tracking-[.02em] m-0">
            <span className="font-script font-normal tracking-normal px-[.1em]">{SITE.name1}</span>{' '}
            <span className="text-gold-ink italic">&amp;</span>{' '}
            <span className="font-script font-normal tracking-normal px-[.1em]">{SITE.name2}</span>
          </p>
          <div className="flex items-center justify-center gap-[18px] text-gold my-[1.1em]">
            <span
              className="h-px w-[60px]"
              style={{ background: 'linear-gradient(90deg,transparent,#C9A86A)' }}
            />
            <Icon name="flower" size={20} style={{ opacity: 0.9, flex: 'none' }} />
            <span
              className="h-px w-[60px]"
              style={{ background: 'linear-gradient(270deg,transparent,#C9A86A)' }}
            />
          </div>
          <p className="font-sans uppercase tracking-[.2em] text-[clamp(12px,1.8vw,15px)] m-0">
            {short}
          </p>
        </div>
        <figure
          className="relative m-0 mx-auto aspect-4/5 w-full max-w-[260px] overflow-hidden md:col-start-1 md:row-start-1 md:max-w-none"
          style={{
            borderRadius: '40% 40% 6px 6px / 31.75% 31.75% 6px 6px',
            boxShadow: '0 24px 60px rgba(44,62,80,.16)',
          }}
        >
          <ImageSlot
            id="closing"
            placeholder="Zdjęcie na zakończenie"
            alt={`Wspólne zdjęcie pary: ${SITE.name1} i ${SITE.name2}`}
            mask="inset(0 round 40% 40% 6px 6px / 31.75% 31.75% 6px 6px)"
          />
        </figure>
      </Reveal>
    </section>
  )
}
