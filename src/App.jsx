import './App.css'
import Carousel from './Carousel'
import multimetro from './assets/img/multimetro.jpg'
import escaner from './assets/img/escaner.jpg'
import pizarra from './assets/img/pizarra.jpg'
import domino from './assets/img/domino.jpg'
import taller from './assets/clases/test/03.jpg'

const PHONE = '318 193 9942'
const WHATSAPP =
  'https://wa.me/573181939942?text=' +
  encodeURIComponent('Hola, quiero información sobre el curso de inyección electrónica.')

const MODULES = [
  {
    title: 'La ECU y el sistema EFI',
    desc: 'Cómo piensa el computador de la moto y cómo se organiza todo el sistema de inyección.',
    topics: ['ECU', 'Funcionamiento del sistema EFI', 'Dispositivos de entrada y salida'],
    icon: 'ecu',
  },
  {
    title: 'Sensores',
    desc: 'Qué mide cada sensor, qué señal entrega y cómo saber si está fallando.',
    topics: ['MAP', 'TPS', 'CKP', 'O₂', 'Sensores de temperatura'],
    icon: 'sensor',
  },
  {
    title: 'Señales eléctricas',
    desc: 'El lenguaje con el que se comunican sensores, actuadores y la ECU.',
    topics: ['Analógicas y digitales', 'Señal PWM', 'Frecuencia', 'Ciclo de trabajo'],
    icon: 'wave',
  },
  {
    title: 'Actuadores',
    desc: 'Los componentes que ejecutan las órdenes de la ECU y cómo comprobarlos.',
    topics: ['Cuerpo de aceleración', 'IAC', 'Inyectores', 'Actuadores'],
    icon: 'throttle',
  },
  {
    title: 'Redes y comunicación',
    desc: 'Cómo hablan entre sí los módulos de la motocicleta y cómo leer esa conversación.',
    topics: ['Protocolo K-Line', 'CAN Bus', 'Comunicación entre módulos'],
    icon: 'network',
  },
  {
    title: 'Diagnóstico en motocicleta',
    desc: 'Uso real de los equipos de medición para encontrar fallas con método.',
    topics: ['Multímetro', 'Osciloscopio', 'Escáner', 'Pruebas y diagnóstico'],
    icon: 'scanner',
  },
]

const YEAR = new Date().getFullYear()

const TICKER = ['ECU', 'MAP', 'TPS', 'CKP', 'O2', 'PWM', 'IAC', 'K-Line', 'CAN Bus', 'Inyectores', 'Osciloscopio', 'Escáner']

function Icon({ name }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }
  switch (name) {
    case 'ecu':
      return (
        <svg {...common} aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="1.5" />
          <path d="M9 2v4M12 2v4M15 2v4M9 18v4M12 18v4M15 18v4M2 9h4M2 12h4M2 15h4M18 9h4M18 12h4M18 15h4" />
          <path d="M9.5 10h5M9.5 12h3M9.5 14h5" />
        </svg>
      )
    case 'sensor':
      return (
        <svg {...common} aria-hidden="true">
          <path d="M8 14.5V4a2 2 0 1 1 4 0v10.5a3.5 3.5 0 1 1-4 0Z" />
          <path d="M10 9v7" />
          <path d="M15 5h5M15 9h3M15 13h5" />
        </svg>
      )
    case 'wave':
      return (
        <svg {...common} aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M4 12h3l1.5-4 2 8 2-8 2 8 1.5-4h4" />
        </svg>
      )
    case 'throttle':
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="12" cy="12" r="6.5" />
          <path d="M7.5 16.5 16.5 7.5" />
          <path d="M2 9v6M22 9v6M2 12h3.5M18.5 12H22" />
        </svg>
      )
    case 'network':
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="12" cy="5" r="2.2" />
          <circle cx="5" cy="12" r="2.2" />
          <circle cx="19" cy="12" r="2.2" />
          <circle cx="12" cy="19" r="2.2" />
          <path d="M10.4 6.6 6.6 10.4M13.6 6.6l3.8 3.8M6.6 13.6l3.8 3.8M17.4 13.6l-3.8 3.8M7.2 12h9.6" />
        </svg>
      )
    case 'scanner':
      return (
        <svg {...common} aria-hidden="true">
          <rect x="5" y="2" width="14" height="20" rx="2" />
          <rect x="7.5" y="4.5" width="9" height="7" rx="1" />
          <path d="M8.5 9.5l1.5-2 1.5 1.5 2-2.5 1.5 2" />
          <circle cx="9" cy="16" r="1" />
          <circle cx="15" cy="16" r="1" />
          <path d="M11 19h2" />
        </svg>
      )
    default:
      return null
  }
}

function EngineMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M7 15h4l3-3h9v3h4l3 3h3v9h-3l-3 3H12l-5-5z"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M14 9h8" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M20.5 16.5 17 22h4.5l-2 4"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z" />
    </svg>
  )
}

function Brand({ size = 30 }) {
  return (
    <a href="#inicio" className="brand" aria-label="EFI Training, inicio">
      <span className="brand__mark">
        <EngineMark size={size} />
      </span>
      <span className="brand__name">
        EFI <span>Training</span>
      </span>
    </a>
  )
}

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Brand />
        <nav className="nav" aria-label="Principal">
          <a href="#temario">Temario</a>
          <a href="#metodo">Método</a>
          <a href="#herramientas">Herramientas</a>
        </nav>
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn--line">
          Reservar cupo
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 className="hero__title">Curso de inyección electrónica</h1>
          <p className="lead">Entiende la inyección de tu moto, de la ECU al escáner.</p>
          <div className="hero__actions">
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn">
              <WhatsAppIcon /> Reserva tu cupo
            </a>
            <a href="#temario" className="link">
              Ver temario
            </a>
          </div>
          <p className="hero__level">Motocicletas con sistema EFI, nivel principiante a intermedio.</p>
        </div>
        <figure className="hero__photo">
          <img
            src={taller}
            alt="Estudiantes del curso midiendo el sistema de inyección de una motocicleta en el taller"
            width="1600"
            height="1200"
            fetchPriority="high"
          />
          <figcaption>Pruebas en el taller, con la moto y los equipos en la mano.</figcaption>
        </figure>
      </div>
    </section>
  )
}

function Terms() {
  return (
    <div className="terms">
      <ul className="container terms__list" aria-label="Temas del curso">
        {TICKER.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  )
}

function Syllabus() {
  return (
    <section className="section" id="temario">
      <div className="container">
        <div className="head head--split">
          <h2>Lo que vas a aprender</h2>
          <p className="lead">
            Seis módulos que recorren el sistema de inyección completo, en el mismo orden en que lo
            vas a encontrar en una moto real.
          </p>
        </div>

        <ol className="modules">
          {MODULES.map((m) => (
            <li className="module" key={m.title}>
              <div className="module__title">
                <Icon name={m.icon} />
                <h3>{m.title}</h3>
              </div>
              <div className="module__body">
                <p>{m.desc}</p>
                <ul className="module__topics">
                  {m.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Method() {
  return (
    <section className="section section--alt" id="metodo">
      <div className="container">
        <h2 className="statement">La inyección electrónica, aprendida de una manera diferente</h2>
        <p className="lead statement__lead">
          Nada de memorizar diapositivas. Los conceptos se construyen en pizarra, se refuerzan con
          dinámicas y se comprueban con la moto y los equipos en la mano.
        </p>

        <ol className="pillars">
          <li>
            <h3>Aprende</h3>
            <p>Entiende la lógica del sistema: qué mide cada sensor y qué decide la ECU.</p>
          </li>
          <li>
            <h3>Practica</h3>
            <p>Mide, compara valores y lee señales reales con multímetro, osciloscopio y escáner.</p>
          </li>
          <li>
            <h3>Aplica</h3>
            <p>Lleva el diagnóstico al taller con un procedimiento claro y ordenado.</p>
          </li>
        </ol>

        <div className="method__photos">
          <figure className="photo">
            <img src={pizarra} alt="Pizarra con el esquema del sensor de temperatura conectado a la ECU" width="1035" height="720" loading="lazy" />
            <figcaption>Del sensor a la ECU, paso a paso en pizarra.</figcaption>
          </figure>
          <figure className="photo">
            <img src={domino} alt="Dinámica de aprendizaje con fichas de dominó" width="1220" height="1157" loading="lazy" />
            <figcaption>Dinámicas con fichas para fijar conceptos.</figcaption>
          </figure>
        </div>

        <div className="section__carousel">
          <Carousel name="clase" wide />
        </div>
      </div>
    </section>
  )
}

function Dynamics() {
  return (
    <section className="section" id="dinamicas">
      <div className="container">
        <div className="head head--split">
          <h2>Se aprende jugando</h2>
          <p className="lead">
            Juegos y evaluaciones interactivas para repasar lo visto y fijar cada concepto antes de
            llegar a la moto.
          </p>
        </div>
        <div className="dynamics__grid">
          <Carousel name="domino" />
          <Carousel name="evaluacion" />
        </div>
      </div>
    </section>
  )
}

function Tools() {
  const tools = [
    {
      name: 'Multímetro',
      spec: 'V, Ω, A',
      text: 'Voltajes de referencia, continuidad y resistencia de sensores y actuadores.',
    },
    {
      name: 'Osciloscopio',
      spec: 'Hz, %, ms',
      text: 'Visualiza la señal real: frecuencia, PWM y ciclo de trabajo de cada componente.',
    },
    {
      name: 'Escáner',
      spec: 'Códigos DTC y datos en vivo',
      text: 'Lectura de códigos de falla y datos en vivo por K-Line y CAN Bus.',
    },
  ]
  return (
    <section className="section section--alt" id="herramientas">
      <div className="container">
        <div className="head">
          <h2>Diagnóstico con los equipos reales</h2>
          <p className="lead">
            Aprendes a usar los tres equipos que necesitas para encontrar cualquier falla en el
            sistema de inyección.
          </p>
        </div>

        <div className="tools">
          <div className="tools__media">
            <figure className="photo">
              <img src={escaner} alt="Escáner de diagnóstico mostrando una forma de onda" width="1254" height="1254" loading="lazy" />
              <figcaption>Prácticas en motocicleta.</figcaption>
            </figure>
            <figure className="photo photo--meter">
              <img src={multimetro} alt="Multímetro marcando 2.67 voltios en el cableado de una motocicleta" width="400" height="345" loading="lazy" />
              <figcaption>
                <strong>2.67 V</strong> Señal del TPS.
              </figcaption>
            </figure>
          </div>
          <ul className="tool-list">
            {tools.map((t) => (
              <li key={t.name}>
                <h3>{t.name}</h3>
                <p className="tool-list__spec">{t.spec}</p>
                <p>{t.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="section__carousel">
          <Carousel name="test" wide />
        </div>
      </div>
    </section>
  )
}

function CallToAction() {
  return (
    <section className="cta" id="reserva">
      <div className="container cta__inner">
        <h2>¡Reserva tu cupo!</h2>
        <p className="lead">
          Cupos limitados. Escríbenos por WhatsApp y te contamos fechas, horarios y todo lo que
          necesitas para empezar.
        </p>
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="cta__phone">
          <WhatsAppIcon />
          <span>
            <small>Escríbenos al</small>
            {PHONE}
          </span>
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Brand size={44} />
        <p>Curso de inyección electrónica para motocicletas.</p>
        <p className="footer__copy">© {YEAR} EFI Training</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Terms />
        <Syllabus />
        <Method />
        <Dynamics />
        <Tools />
        <CallToAction />
      </main>
      <Footer />
    </>
  )
}
