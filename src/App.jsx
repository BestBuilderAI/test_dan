import { useEffect, useRef, useState } from 'react'
import './App.css'
import heroKatya from './assets/hero-katya.webp'
import progMethod from './assets/prog-method.webp'
import progSlim from './assets/prog-slim.webp'
import progBooty1 from './assets/prog-booty1.webp'
import progFlat from './assets/prog-flat.webp'

const PROGRAMS = [
  {
    id: 'method',
    badge: 'ФЛАГМАН',
    type: 'Метод Усмановой',
    title: 'Метод Усмановой',
    image: progMethod,
    description:
      'Освоите технику и втянетесь в регулярные тренировки — без травм и через силу. Первая программа, с которой начинают все ученицы Кати.',
    accent: '#e85d8a',
  },
  {
    id: 'slim',
    badge: 'Марафон',
    type: 'Стройности',
    title: 'Марафон Стройности',
    image: progSlim,
    description:
      'Первый видимый результат за 21 день — уходит первый жир, появляется тонус и лёгкость. Для тех, кто стартует с нуля.',
    accent: '#f4a261',
  },
  {
    id: 'booty1',
    badge: 'Марафон',
    type: 'Упругая попа 1.0',
    title: 'Упругая попа 1.0',
    image: progBooty1,
    description:
      'Первый объём и подтянутость ягодиц — с собственным весом. Для тех, кто впервые целенаправленно работает над попой.',
    accent: '#e76f8a',
  },
  {
    id: 'flat',
    badge: 'Марафон',
    type: 'Плоский живот',
    title: 'Плоский живот',
    image: progFlat,
    description:
      'Убрать вываливающийся живот, который не уходит даже после похудения. Тренировки на глубокие мышцы пресса.',
    accent: '#d45d79',
  },
]

const ACHIEVEMENTS = [
  'Вице-чемпионка мира и чемпионка России по фитнес-бикини',
  'Профессиональный фитнес-тренер с опытом более 15 лет',
  'Мама 2-х детей. За 100 дней после родов похудела на 20 кг',
  'Автор первых в России масштабных марафонов стройности',
  'Чемпионка России и мира по жиму лёжа',
]

function formatPhone(raw) {
  let digits = raw.replace(/\D/g, '')
  if (digits.startsWith('8')) digits = '7' + digits.slice(1)
  if (!digits.startsWith('7')) digits = '7' + digits
  digits = digits.slice(0, 11)

  const rest = digits.slice(1)
  let out = '+7'
  if (rest.length > 0) out += ' (' + rest.slice(0, 3)
  if (rest.length >= 3) out += ') ' + rest.slice(3, 6)
  if (rest.length >= 6) out += '-' + rest.slice(6, 8)
  if (rest.length >= 8) out += '-' + rest.slice(8, 10)
  return out
}

function App() {
  const programsRef = useRef(null)
  const formRef = useRef(null)
  const modalCloseRef = useRef(null)
  const lastFocusedRef = useRef(null)
  const [activeProgram, setActiveProgram] = useState(null)
  const [formData, setFormData] = useState({ name: '', phone: '', goal: '' })
  const [formStatus, setFormStatus] = useState('idle')
  const [formMessage, setFormMessage] = useState('')
  const [liveCount, setLiveCount] = useState(3696)

  useEffect(() => {
    const id = setInterval(() => {
      setLiveCount((prev) => {
        const delta = Math.floor(Math.random() * 11) - 4
        return Math.min(4200, Math.max(3500, prev + delta))
      })
    }, 2500)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (!activeProgram) return undefined
    lastFocusedRef.current = document.activeElement
    modalCloseRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProgram(null)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      lastFocusedRef.current?.focus?.()
    }
  }, [activeProgram])

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleProgramClick = (program) => {
    setActiveProgram(program)
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    const nextValue = name === 'phone' ? formatPhone(value) : value
    setFormData((prev) => ({ ...prev, [name]: nextValue }))
    if (formStatus === 'error') setFormStatus('idle')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const phoneDigits = formData.phone.replace(/\D/g, '')

    if (!formData.name.trim()) {
      setFormStatus('error')
      setFormMessage('Пожалуйста, укажите ваше имя')
      return
    }
    if (phoneDigits.length < 10) {
      setFormStatus('error')
      setFormMessage('Введите корректный номер телефона')
      return
    }
    if (!formData.goal) {
      setFormStatus('error')
      setFormMessage('Выберите цель тренировок')
      return
    }

    setFormStatus('success')
    setFormMessage(
      `Спасибо, ${formData.name.trim()}! Мы свяжемся с вами по номеру ${formData.phone} и подберём программу под цель «${formData.goal}».`
    )
  }

  const handleResetForm = () => {
    setFormData({ name: '', phone: '', goal: '' })
    setFormStatus('idle')
    setFormMessage('')
  }

  return (
    <div className="page">
      {/* Screen 1: Hero */}
      <section className="hero" aria-label="Главный экран">
        <div className="hero__bg" aria-hidden="true" />
        <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">Фитнес с Катей Усмановой</p>
          <h1 className="hero__title">
            Приведите тело в форму
            <span>с чемпионкой Катей Усмановой</span>
          </h1>
          <p className="hero__subtitle">
            <strong>без диет, голода и запретов</strong>
            <br />
            с пользой для здоровья
          </p>
          <p className="hero__desc">
            Похудеть, подтянуть попу и живот, набрать форму в зале, восстановиться
            после родов — тренировки и питание под вашу цель
          </p>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => scrollTo(programsRef)}
          >
            Выбрать программу
          </button>
        </div>
        <div className="hero__visual">
          <div className="hero__photo">
            <img
              className="hero__photo-img"
              src={heroKatya}
              alt="Катя Усманова"
            />
          </div>
          <div className="hero__badge">
            <span className="hero__badge-num">580 000+</span>
            <span className="hero__badge-text">учениц</span>
          </div>
        </div>
        </div>
      </section>

      {/* Screen 2: About + Programs */}
      <section className="about" aria-label="О Кате Усмановой">
        <div className="about__inner">
          <h2 className="section-title">
            Доверьте своё тело чемпионке
            <span>фитнес-бикини и тренеру Кате Усмановой</span>
          </h2>
          <p className="about__text">
            С 2015 года создаёт топовые тренировки для идеальных ягодиц, плоского
            живота и стройности без жёстких диет. Уже более 580 000+ участниц
            тренируются с Катей, ведь она:
          </p>
          <ul className="about__list">
            {ACHIEVEMENTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="live" aria-label="Активность прямо сейчас">
        <div className="live__inner">
          <span className="live__dot" aria-hidden="true" />
          <span className="live__text">Тренируются прямо сейчас</span>
          <span className="live__count">{liveCount.toLocaleString('ru-RU')}</span>
        </div>
      </section>

      <section className="programs" ref={programsRef} aria-label="Программы тренировок">
        <div className="programs__inner">
        <div className="programs__header">
          <h2 className="section-title section-title--left">Тренировки дома</h2>
          <p className="programs__hint">Листайте вправо →</p>
        </div>
        <div className="programs__scroll" role="list">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="program-card"
              role="listitem"
              style={{ '--card-accent': program.accent }}
            >
              <div className="program-card__media">
                <img src={program.image} alt={program.title} loading="lazy" />
              </div>
              <div className="program-card__top">
                <span className="program-card__badge">{program.badge}</span>
                <span className="program-card__type">{program.type}</span>
              </div>
              <h3 className="program-card__title">{program.title}</h3>
              <p className="program-card__desc">
                <strong>{program.description.split(' — ')[0]}</strong>
                {program.description.includes(' — ')
                  ? ` — ${program.description.split(' — ').slice(1).join(' — ')}`
                  : ''}
              </p>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => handleProgramClick(program)}
              >
                Подробнее
              </button>
            </article>
          ))}
        </div>
        </div>
      </section>

      {/* Screen 3: CTA + Form */}
      <section className="cta" ref={formRef} aria-label="Подбор программы">
        <div className="cta__inner">
          <h2 className="cta__title">НЕ ЗНАЕТЕ, С ЧЕГО НАЧАТЬ?</h2>
          <p className="cta__subtitle">
            Напишите нам и подберём программу под вашу цель и уровень.
            <br />
            Это бесплатно и быстро.
          </p>

          {formStatus === 'success' ? (
            <div className="form-success" role="status">
              <div className="form-success__icon" aria-hidden="true">
                ✓
              </div>
              <p className="form-success__text">{formMessage}</p>
              <button type="button" className="btn btn--primary" onClick={handleResetForm}>
                Отправить ещё раз
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <label className="field">
                <span className="field__label">Ваше имя</span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="Как к вам обращаться?"
                  autoComplete="name"
                />
              </label>

              <label className="field">
                <span className="field__label">Телефон</span>
                <input
                  type="tel"
                  name="phone"
                  inputMode="tel"
                  maxLength={18}
                  value={formData.phone}
                  onChange={handleFormChange}
                  placeholder="+7 (___) ___-__-__"
                  autoComplete="tel"
                />
              </label>

              <label className="field">
                <span className="field__label">Ваша цель</span>
                <select
                  name="goal"
                  value={formData.goal}
                  onChange={handleFormChange}
                >
                  <option value="">Выберите цель</option>
                  <option value="Похудение">Похудение</option>
                  <option value="Упругая попа">Упругая попа</option>
                  <option value="Плоский живот">Плоский живот</option>
                  <option value="Форма в зале">Форма в зале</option>
                  <option value="После родов">Восстановление после родов</option>
                </select>
              </label>

              {formStatus === 'error' && (
                <p className="form-error" role="alert">
                  {formMessage}
                </p>
              )}

              <button type="submit" className="btn btn--primary btn--full">
                Подобрать программу
              </button>

              <p className="form-note">
                Нажимая кнопку, вы соглашаетесь на обработку персональных данных
              </p>
            </form>
          )}
        </div>
      </section>

      <footer className="footer">
        <p>© ООО «Онлайн Фитнес», 2020 — 2026</p>
        <p className="footer__note">
          Тренировки и питание с Катей Усмановой · help@usmanovasport.ru
        </p>
      </footer>

      {activeProgram && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setActiveProgram(null)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal__close"
              aria-label="Закрыть"
              ref={modalCloseRef}
              onClick={() => setActiveProgram(null)}
            >
              ×
            </button>
            <div className="modal__media">
              <img src={activeProgram.image} alt={activeProgram.title} />
            </div>
            <span className="program-card__badge">{activeProgram.badge}</span>
            <h3 id="modal-title" className="modal__title">
              {activeProgram.title}
            </h3>
            <p className="modal__desc">{activeProgram.description}</p>
            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={() => {
                setActiveProgram(null)
                scrollTo(formRef)
              }}
            >
              Хочу эту программу
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
