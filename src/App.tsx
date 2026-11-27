import { useState } from 'react'

const highlights = [
  {
    number: '01',
    title: 'Морське агентування',
    text: 'Організація та супровід морських процесів, увага до деталей і вміння знаходити рішення там, де важлива кожна хвилина.',
    tag: 'Професійна сфера',
  },
  {
    number: '02',
    title: 'Мода та дизайн',
    text: 'Люблю стиль, красиві речі, гармонійні простори й деталі, з яких народжується особлива атмосфера.',
    tag: 'Натхнення',
  },
  {
    number: '03',
    title: 'Сайти та штучний інтелект',
    text: 'З цікавістю відкриваю світ веброзробки й експериментую зі створенням сайтів за допомогою AI-інструментів.',
    tag: 'Нові горизонти',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="На головну">
          <span className="brand-mark">N.</span>
          <span>НАТАЛІЯ <i> особиста історія</i></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Відкрити меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span />
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#about" onClick={closeMenu}>Про мене</a>
          <a href="#interests" onClick={closeMenu}>Мої захоплення</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Знайомство <span>↗</span></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> ВІДКРИТА ДО НОВОГО</p>
          <h1>Море можливостей.<br /><em>Життя зі смаком.</em></h1>
          <p className="hero-description">
            Я Наталія. Поєдную професійність морської справи з любов’ю до краси,
            подорожей, цікавих людей і нових технологій.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#about">Дізнатися більше <span>↘</span></a>
            <span className="hero-note">52 роки — і попереду ще стільки цікавого</span>
          </div>
          <div className="hero-signature">Nataliia<span> ✳ </span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo" role="img" aria-label="Морське узбережжя в сонячний день" />
          <div className="photo-label"><span>01 / 03</span><span>Мій простір натхнення</span></div>
          <div className="round-stamp"><span>LIVE · LOVE · CREATE ·</span><b>✳</b></div>
        </div>
        <div className="hero-bottom"><span>ОДЕСА · УКРАЇНА</span><span>ПРОФЕСІЯ / СТИЛЬ / НАТХНЕННЯ</span><span>ПРОКРУТІТЬ ВНИЗ ↓</span></div>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="section-kicker">01 — КОРОТКО ПРО МЕНЕ</div>
        <div className="intro-content">
          <h2>Ціную досвід,<br />але <em>не зупиняюсь</em><br />на досягнутому.</h2>
          <div className="intro-text">
            <p>У професійному житті я — спеціалістка з морського агентування. Це сфера, де важливі відповідальність, комунікація, точність і вміння тримати курс за будь-яких обставин.</p>
            <p>А поза роботою мене надихають естетика, мода, дизайн, сонце й море. Люблю добре проводити час, відкривати нове та вчитися тому, що ще вчора здавалося незнайомим.</p>
            <div className="signature-line">З цікавістю до життя — Наталія <span>♡</span></div>
          </div>
        </div>
      </section>

      <section className="work-section" id="interests">
        <div className="section-wrap">
          <div className="section-kicker light-kicker">02 — МОЇ СВІТИ</div>
          <div className="work-heading">
            <h2>Різні захоплення.<br /><em>Один мій стиль.</em></h2>
            <p>Мені подобається, коли в житті є баланс: змістовна справа, краса навколо та простір для експериментів.</p>
          </div>
          <div className="interest-grid">
            {highlights.map((item) => (
              <article className="interest-card" key={item.number}>
                <div className="card-top"><span>{item.number}</span><span>↗</span></div>
                <div className="card-rule" />
                <p className="card-tag">{item.tag}</p>
                <h3>{item.title}</h3>
                <p className="card-description">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="life-section section-wrap">
        <div className="life-image" role="img" aria-label="Сонячний пляж і море" />
        <div className="life-copy">
          <div className="section-kicker">03 — МАЛЕНЬКІ РАДОЩІ</div>
          <h2>Сонце на шкірі.<br /><em>Море в думках.</em></h2>
          <p>Пляж, тепле сонце, красиві місця, смачна їжа, щирі розмови й люди, з якими легко. Я вірю, що вміння насолоджуватися моментом — теж важливе мистецтво.</p>
          <div className="life-quote">«Життя створене не лише для планів, а й для прекрасних моментів».</div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orbit orbit-one" />
        <div className="contact-orbit orbit-two" />
        <div className="contact-inner">
          <p className="eyebrow contact-eyebrow">БУДЬМО НА ЗВ’ЯЗКУ</p>
          <h2>Попереду —<br /><em>цікаві історії.</em></h2>
          <p>Завжди рада новим знайомствам, ідеям та приводам для натхнення.</p>
          <a className="button button-light" href="#about">Познайомитися ближче <span>↗</span></a>
        </div>
        <div className="contact-spark">✳</div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">N.</span><span>НАТАЛІЯ <i> особиста історія</i></span></a>
        <span>З теплом до життя та цікавістю до світу.</span>
        <a href="#home" className="back-top">НАГОРУ ↑</a>
        <span className="copyright">© {new Date().getFullYear()} NATALIIA</span>
      </footer>
    </main>
  )
}

export default App
