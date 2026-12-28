import { FormEvent, useEffect, useMemo, useState } from 'react'
import cyberNetwork from './assets/cyber-network.webp'
import DesignCases from './DesignCases'

type IconName =
  | 'arrow'
  | 'check'
  | 'chevron'
  | 'code'
  | 'download'
  | 'github'
  | 'globe'
  | 'layers'
  | 'linkedin'
  | 'location'
  | 'mail'
  | 'menu'
  | 'moon'
  | 'network'
  | 'palette'
  | 'phone'
  | 'reset'
  | 'server'
  | 'shield'
  | 'sun'
  | 'terminal'
  | 'tool'
  | 'user'
  | 'whatsapp'
  | 'x'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    code: <><path d="m8 9-3 3 3 3" /><path d="m16 9 3 3-3 3" /><path d="m14 5-4 14" /></>,
    download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
    github: <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.4 4 5 5 0 0 0 19.3.5S18.2.1 15 2a13.4 13.4 0 0 0-7 0C4.8.1 3.7.5 3.7.5A5 5 0 0 0 3.6 4a5.4 5.4 0 0 0-1.4 3.7c0 5.3 3.5 6.5 6.8 7A4.8 4.8 0 0 0 8 18v4" />,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" /><path d="M2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></>,
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />,
    network: <><circle cx="12" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><path d="M12 7v5M6.8 17.2 12 12l5.2 5.2" /></>,
    palette: <><path d="M12 3a9 9 0 0 0 0 18h1.5a1.5 1.5 0 0 0 0-3H12a2 2 0 0 1 0-4h2.5A6.5 6.5 0 0 0 21 7.5C21 5 17 3 12 3Z" /><circle cx="7.5" cy="10.5" r=".7" fill="currentColor" /><circle cx="10" cy="7" r=".7" fill="currentColor" /><circle cx="14.5" cy="6.5" r=".7" fill="currentColor" /><circle cx="17.5" cy="9.5" r=".7" fill="currentColor" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.4 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z" />,
    reset: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></>,
    server: <><rect x="3" y="3" width="18" height="7" rx="2" /><rect x="3" y="14" width="18" height="7" rx="2" /><path d="M7 6.5h.01M7 17.5h.01" /></>,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" /></>,
    terminal: <><path d="m4 17 6-5-6-5" /><path d="M12 19h8" /></>,
    tool: <><path d="M14.7 6.3a4 4 0 0 0-5-5l2.1 2.1-8.4 8.4a2 2 0 0 0 2.8 2.8l8.4-8.4 2.1 2.1a4 4 0 0 0-2-2Z" /><path d="m15 15 6 6" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 22a8 8 0 0 1 16 0" /></>,
    whatsapp: <><path d="M20.1 11.7a8.1 8.1 0 0 1-12.3 6.9L4 19.5l1.1-3.6a8.1 8.1 0 1 1 15-4.2Z" /><path d="M8.2 8.2c.2-.4.4-.5.7-.5h.4c.2 0 .4.2.5.4l.7 1.6c.1.2 0 .4-.1.5l-.5.6c-.2.2-.2.3-.1.5.4.7.9 1.2 1.5 1.6.7.4 1.2.5 1.5.2l.5-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.2.3.4-.1.6-.4 1-.8 1.3-.4.3-1 .4-1.7.1-1-.3-2-.9-2.9-1.9-1.1-1.1-1.7-2.1-1.9-3-.1-.6 0-1.2.3-1.7Z" /></>,
    x: <path d="m6 6 12 12M18 6 6 18" />,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const navItems = [
  ['Accueil', 'accueil'],
  ['À propos', 'apropos'],
  ['Compétences', 'competences'],
  ['Projets', 'projets'],
  ['UI/UX', 'design'],
  ['Parcours', 'parcours'],
  ['Contact', 'contact'],
]

type ThemeMode = 'dark' | 'light'
type ThemeSettings = {
  preset: string
  mode: ThemeMode
  primary: string
  secondary: string
  accent: string
}

const themePresets = [
  { id: 'midnight', name: 'Midnight Blue', mode: 'dark' as ThemeMode, primary: '#3478f6', secondary: '#53d9ff', accent: '#4de3a4', bg: '#07101e', soft: '#0a1627', surface: '#0d1b2e', surface2: '#112238' },
  { id: 'purple', name: 'Cyber Purple', mode: 'dark' as ThemeMode, primary: '#8b5cf6', secondary: '#d946ef', accent: '#22d3ee', bg: '#08070f', soft: '#100c1b', surface: '#151022', surface2: '#1c1530' },
  { id: 'emerald', name: 'Emerald Green', mode: 'dark' as ThemeMode, primary: '#10b981', secondary: '#34d399', accent: '#a3e635', bg: '#04110d', soft: '#071a14', surface: '#0a211a', surface2: '#0e2b22' },
  { id: 'light', name: 'Clean Light', mode: 'light' as ThemeMode, primary: '#2563eb', secondary: '#38bdf8', accent: '#10b981', bg: '#f6f9fd', soft: '#edf3fa', surface: '#ffffff', surface2: '#f1f5fa' },
  { id: 'gold', name: 'Black & Gold', mode: 'dark' as ThemeMode, primary: '#d4a72c', secondary: '#f5c451', accent: '#e7b943', bg: '#090909', soft: '#11100c', surface: '#18160f', surface2: '#211e14' },
]

const defaultTheme: ThemeSettings = {
  preset: 'midnight',
  mode: 'dark',
  primary: '#3478f6',
  secondary: '#53d9ff',
  accent: '#4de3a4',
}

function loadTheme(): ThemeSettings {
  try {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved) return { ...defaultTheme, ...JSON.parse(saved) }
    const oldMode = localStorage.getItem('theme')
    if (oldMode === 'light') {
      const light = themePresets.find(item => item.id === 'light')!
      return { preset: light.id, mode: light.mode, primary: light.primary, secondary: light.secondary, accent: light.accent }
    }
    return defaultTheme
  } catch {
    return defaultTheme
  }
}

const skills = [
  { icon: 'network' as IconName, title: 'Réseaux informatiques', level: 'Pratique en laboratoire', items: ['Configuration Cisco', 'Parcours CCNA', 'VLAN, routage & commutation', 'DHCP, DNS & SSH'] },
  { icon: 'shield' as IconName, title: 'Cybersécurité', level: 'En développement', items: ['Sécurité des réseaux', 'Sécurisation SSH', 'AAA & authentification', 'Surveillance réseau'] },
  { icon: 'server' as IconName, title: 'Administration systèmes', level: 'Pratique régulière', items: ['Windows Server', 'Ubuntu, Debian & AlmaLinux', 'Gestion des utilisateurs', 'Services réseau'] },
  { icon: 'code' as IconName, title: 'Développement web', level: 'Fondamentaux', items: ['HTML sémantique', 'CSS responsive'] },
  { icon: 'tool' as IconName, title: 'Outils & virtualisation', level: 'Utilisation pratique', items: ['Cisco Packet Tracer', 'GNS3', 'VMware Workstation'] },
]

const projects = [
  { id: 'surveillance-reseau', icon: 'shield' as IconName, n: '01', title: 'Surveillance & sécurisation réseau', description: "Conception d'une architecture permettant d'observer le trafic et de renforcer la sécurité d'un réseau informatique.", tags: ['Sécurité réseau', 'Supervision', 'Linux'], detail: "Ce projet explore la conception d'un dispositif de surveillance réseau : identification des actifs, observation du trafic, définition des événements à surveiller et proposition de mesures de durcissement. L'objectif est de mieux comprendre la visibilité nécessaire pour détecter les comportements anormaux.", points: ['Cartographie logique de l’infrastructure', 'Définition des points de supervision', 'Analyse des risques et recommandations', 'Documentation technique de la solution'] },
  { id: 'vlan-routage', icon: 'network' as IconName, n: '02', title: 'Infrastructure VLAN & routage', description: "Segmentation d'un réseau en VLAN et configuration du routage pour organiser et contrôler les communications.", tags: ['Cisco', 'VLAN', 'Routing'], detail: "Une infrastructure de laboratoire conçue pour mettre en pratique la segmentation logique, l'adressage IP et la communication inter-VLAN. Le projet met l'accent sur une topologie claire, testable et documentée.", points: ['Plan d’adressage structuré', 'Création et affectation des VLAN', 'Configuration du routage inter-VLAN', 'Tests de connectivité et dépannage'] },
  { id: 'serveur-linux', icon: 'server' as IconName, n: '03', title: 'Serveur Linux & services réseau', description: "Installation d'un serveur Linux et configuration méthodique des principaux services d'infrastructure.", tags: ['Linux', 'DNS', 'DHCP'], detail: "Mise en place d'un environnement serveur Linux afin de pratiquer l'installation, la gestion des utilisateurs et la configuration de services réseau essentiels dans un contexte de laboratoire.", points: ['Installation et durcissement de base', 'Gestion des comptes et permissions', 'Configuration de services réseau', 'Vérification et journalisation'] },
  { id: 'authentification-aaa', icon: 'user' as IconName, n: '04', title: 'Authentification AAA Cisco', description: "Configuration des mécanismes d'authentification, d'autorisation et de traçabilité sur des équipements Cisco.", tags: ['Cisco IOS', 'AAA', 'Sécurité'], detail: "Travail pratique autour du modèle AAA pour mieux contrôler l'accès administratif aux équipements réseau. Les scénarios couvrent la politique d'accès et les mécanismes de repli.", points: ['Définition des méthodes d’authentification', 'Contrôle des accès administratifs', 'Scénario de secours local', 'Validation des accès en laboratoire'] },
  { id: 'ssh-securise', icon: 'terminal' as IconName, n: '05', title: 'Accès SSH sécurisé', description: "Mise en place d'une administration distante chiffrée avec des paramètres d'accès renforcés.", tags: ['SSH', 'Linux', 'Hardening'], detail: "Configuration d'un accès distant sécurisé pour remplacer les protocoles non chiffrés et appliquer de bonnes pratiques d'administration : comptes dédiés, permissions contrôlées et vérification des journaux.", points: ['Activation de l’accès SSH', 'Restriction des utilisateurs autorisés', 'Renforcement de la configuration', 'Contrôle des journaux de connexion'] },
]

const education = [
  { date: '2024 — 2026', title: 'Licence en Génie informatique', place: 'Université Nongo Conakry', type: 'Formation universitaire' },
  { date: '2025 — 2026', title: 'Data Analytics', place: 'Coursera', type: 'Formation en ligne' },
  { date: '2023 — 2024', title: 'Licence 1 en Informatique', place: 'Université Roi Mohamed 6', type: 'Formation universitaire' },
  { date: 'Parcours technique', title: 'CCNA : Enterprise Networking, Security & Automation', place: 'Cisco Networking Academy', type: 'Formation réseau' },
  { date: 'Formation', title: 'Introduction à la cybersécurité', place: 'Cisco Networking Academy', type: 'Cybersécurité' },
  { date: 'Formations', title: 'Compétences numériques, bases de données & sécurité informatique', place: 'Orange Digital Center', type: 'Développement professionnel' },
]

const experiences = [
  { icon: 'user' as IconName, role: 'Bénévole', org: 'Association Miroir éducatif', text: 'Engagement associatif, soutien aux initiatives éducatives et collaboration au sein d’une équipe.', skills: ['Esprit d’équipe', 'Engagement', 'Communication'] },
  { icon: 'location' as IconName, role: 'Livreur', org: 'Fina Dawa Ko Guessa', text: 'Organisation des livraisons, sens du service et gestion rigoureuse des priorités.', skills: ['Ponctualité', 'Organisation', 'Service client'] },
  { icon: 'mail' as IconName, role: 'Vice-président', org: 'Club de débat du Lycée Lavoisier', text: 'Participation à l’animation du club, coordination des activités et prise de parole en public.', skills: ['Leadership', 'Éloquence', 'Coordination'] },
]

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading reveal">
    <span className="eyebrow"><span />{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>
}

function App() {
  const [theme, setTheme] = useState<ThemeSettings>(loadTheme)
  const [customizerOpen, setCustomizerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [typedIndex, setTypedIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null)
  const [sent, setSent] = useState(false)
  const words = useMemo(() => ['Network Enthusiast', 'Cybersecurity Learner', 'IT Systems Administrator'], [])

  useEffect(() => {
    const root = document.documentElement
    const preset = themePresets.find(item => item.id === theme.preset)
    const base = preset && preset.mode === theme.mode ? preset : theme.mode === 'light'
      ? { bg: '#f6f9fd', soft: '#edf3fa', surface: '#ffffff', surface2: '#f1f5fa' }
      : { bg: '#07101e', soft: '#0a1627', surface: '#0d1b2e', surface2: '#112238' }
    root.dataset.theme = theme.mode
    root.style.setProperty('--bg', base.bg)
    root.style.setProperty('--bg-soft', base.soft)
    root.style.setProperty('--surface', base.surface)
    root.style.setProperty('--surface-2', base.surface2)
    root.style.setProperty('--blue', theme.primary)
    root.style.setProperty('--blue-bright', theme.primary)
    root.style.setProperty('--cyan', theme.secondary)
    root.style.setProperty('--green', theme.accent)
    document.body.classList.add('theme-changing')
    const transition = window.setTimeout(() => document.body.classList.remove('theme-changing'), 460)
    localStorage.setItem('portfolio-theme', JSON.stringify(theme))
    return () => window.clearTimeout(transition)
  }, [theme])

  useEffect(() => {
    const cursor = document.querySelector<HTMLElement>('.cursor-dot')
    const followPointer = (event: PointerEvent) => {
      if (cursor) cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
    }
    window.addEventListener('pointermove', followPointer, { passive: true })
    return () => window.removeEventListener('pointermove', followPointer)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible'))
    }, { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect() }
  }, [])

  useEffect(() => {
    const word = words[typedIndex]
    const complete = typedText === word
    const empty = typedText === ''
    const timeout = window.setTimeout(() => {
      if (complete && !deleting) return setDeleting(true)
      if (empty && deleting) {
        setDeleting(false)
        setTypedIndex((index) => (index + 1) % words.length)
        return
      }
      setTypedText(word.slice(0, typedText.length + (deleting ? -1 : 1)))
    }, complete ? 1500 : deleting ? 42 : 78)
    return () => window.clearTimeout(timeout)
  }, [typedText, deleting, typedIndex, words])

  useEffect(() => {
    document.body.style.overflow = activeProject || menuOpen || customizerOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [activeProject, menuOpen, customizerOpen])

  function selectPreset(id: string) {
    const preset = themePresets.find(item => item.id === id)
    if (!preset) return
    setTheme({ preset: preset.id, mode: preset.mode, primary: preset.primary, secondary: preset.secondary, accent: preset.accent })
  }

  function changeColor(key: 'primary' | 'secondary' | 'accent', value: string) {
    setTheme(current => ({ ...current, preset: 'custom', [key]: value }))
  }

  function changeMode(mode: ThemeMode) {
    setTheme(current => ({ ...current, mode }))
  }

  function resetTheme() {
    setTheme(defaultTheme)
  }

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio — Message de ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\nDe : ${data.get('name')}\nEmail : ${data.get('email')}`)
    setSent(true)
    window.location.href = `mailto:mamadoubabab03@gmail.com?subject=${subject}&body=${body}`
  }

  function openProject(project: (typeof projects)[number]) {
    setActiveProject(project)
    window.history.replaceState(null, '', `#projet-${project.id}`)
  }

  function closeProject() {
    setActiveProject(null)
    window.history.replaceState(null, '', '#projets')
  }

  return <div className="site-shell">
    <div className="cursor-dot" />
    <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
      <a className="brand" href="#accueil" aria-label="Accueil">
        <span>MBB</span><b>Mamadou Baba Baldé</b>
      </a>
      <nav className="desktop-nav" aria-label="Navigation principale">
        {navItems.map(([label, target]) => <a key={target} href={`#${target}`}>{label}</a>)}
      </nav>
      <div className="nav-actions">
        <button className="icon-button customizer-trigger" onClick={() => setCustomizerOpen(true)} aria-label="Personnaliser le thème" aria-expanded={customizerOpen}>
          <Icon name="palette" size={18} />
          <i style={{ background: theme.primary }} />
        </button>
        <button className="icon-button" onClick={() => changeMode(theme.mode === 'dark' ? 'light' : 'dark')} aria-label={`Activer le mode ${theme.mode === 'dark' ? 'clair' : 'sombre'}`}>
          <Icon name={theme.mode === 'dark' ? 'sun' : 'moon'} size={18} />
        </button>
        <a className="button small desktop-cv" href={`${import.meta.env.BASE_URL}CV-Mamadou-Baba-Balde.pdf`} download><Icon name="download" size={17} /> CV</a>
        <button className="icon-button menu-button" onClick={() => setMenuOpen(true)} aria-label="Ouvrir le menu"><Icon name="menu" /></button>
      </div>
    </header>

    <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
      <button className="icon-button close-menu" onClick={() => setMenuOpen(false)} aria-label="Fermer le menu"><Icon name="x" /></button>
      <span className="eyebrow"><span />Navigation</span>
      <nav>{navItems.map(([label, target], index) => <a key={target} href={`#${target}`} onClick={() => setMenuOpen(false)}><small>0{index + 1}</small>{label}</a>)}</nav>
      <a className="button primary" href={`${import.meta.env.BASE_URL}CV-Mamadou-Baba-Balde.pdf`} download><Icon name="download" /> Télécharger mon CV</a>
    </div>

    <div className={`customizer-layer ${customizerOpen ? 'open' : ''}`} aria-hidden={!customizerOpen}>
      <button className="customizer-backdrop" onClick={() => setCustomizerOpen(false)} aria-label="Fermer la personnalisation" />
      <aside className="theme-customizer" role="dialog" aria-modal="true" aria-labelledby="customizer-title">
        <div className="customizer-head">
          <div>
            <span className="eyebrow"><span />Votre interface</span>
            <h2 id="customizer-title">Personnaliser<br />mon expérience</h2>
          </div>
          <button className="icon-button" onClick={() => setCustomizerOpen(false)} aria-label="Fermer"><Icon name="x" /></button>
        </div>

        <div className="customizer-section">
          <div className="customizer-label"><span>Thèmes prédéfinis</span><small>05 OPTIONS</small></div>
          <div className="theme-presets">
            {themePresets.map(preset => <button
              className={`preset-card ${theme.preset === preset.id ? 'active' : ''}`}
              key={preset.id}
              onClick={() => selectPreset(preset.id)}
              aria-pressed={theme.preset === preset.id}
            >
              <span className="preset-preview" style={{ background: preset.bg }}>
                <i style={{ background: preset.primary }} />
                <i style={{ background: preset.secondary }} />
                <i style={{ background: preset.accent }} />
              </span>
              <span><b>{preset.name}</b><small>{preset.mode === 'dark' ? 'Sombre' : 'Clair'}</small></span>
              {theme.preset === preset.id && <span className="preset-check"><Icon name="check" size={13} /></span>}
            </button>)}
          </div>
        </div>

        <div className="customizer-section">
          <div className="customizer-label"><span>Mode d’affichage</span><small>{theme.mode.toUpperCase()}</small></div>
          <div className="mode-switch" role="group" aria-label="Mode d'affichage">
            <button className={theme.mode === 'dark' ? 'active' : ''} onClick={() => changeMode('dark')}><Icon name="moon" size={17} /> Dark</button>
            <button className={theme.mode === 'light' ? 'active' : ''} onClick={() => changeMode('light')}><Icon name="sun" size={17} /> Light</button>
          </div>
        </div>

        <div className="customizer-section">
          <div className="customizer-label"><span>Palette personnalisée</span><small>{theme.preset === 'custom' ? 'ACTIVE' : 'LIBRE'}</small></div>
          <div className="color-controls">
            {([
              ['primary', 'Principale', theme.primary],
              ['secondary', 'Secondaire', theme.secondary],
              ['accent', 'Accentuation', theme.accent],
            ] as const).map(([key, label, color]) => <label key={key}>
              <span className="color-swatch" style={{ background: color }}><input type="color" value={color} onChange={event => changeColor(key, event.target.value)} aria-label={`Couleur ${label.toLowerCase()}`} /></span>
              <span><b>{label}</b><small>{color.toUpperCase()}</small></span>
              <Icon name="chevron" size={15} />
            </label>)}
          </div>
        </div>

        <div className="customizer-footer">
          <div className="active-palette">
            <i style={{ background: theme.primary }} /><i style={{ background: theme.secondary }} /><i style={{ background: theme.accent }} />
            <span>Palette active</span>
          </div>
          <button className="reset-button" onClick={resetTheme}><Icon name="reset" size={16} /> Réinitialiser</button>
        </div>
      </aside>
    </div>

    <main>
      <section className="hero" id="accueil">
        <div className="hero-grid" aria-hidden="true" />
        <div className="orb orb-one" aria-hidden="true" />
        <div className="orb orb-two" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-copy">
            <div className="availability"><i /> Ouvert aux opportunités de stage</div>
            <p className="hero-intro">Bonjour, je suis</p>
            <h1>Mamadou Baba<br /><span>Baldé.</span></h1>
            <div className="type-line"><span>&gt;_</span> {typedText}<i /></div>
            <p className="hero-description">Étudiant en informatique, spécialisé en <strong>réseaux et cybersécurité</strong>. Je construis aujourd’hui les compétences qui protégeront les infrastructures de demain.</p>
            <div className="hero-actions">
              <a className="button primary" href={`${import.meta.env.BASE_URL}CV-Mamadou-Baba-Balde.pdf`} download><Icon name="download" /> Télécharger mon CV</a>
              <a className="button ghost" href="#projets">Découvrir mes projets <Icon name="arrow" /></a>
            </div>
            <div className="hero-meta">
              <span><Icon name="location" size={17} /> Conakry, Guinée</span>
              <span><Icon name="globe" size={17} /> Français · English</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-frame">
              <img src={cyberNetwork} alt="Visualisation abstraite d'une infrastructure réseau sécurisée" />
              <div className="avatar"><span>MBB</span><small>Réseaux & Cyber</small></div>
              <div className="status-chip"><i /><div><small>SYSTEM STATUS</small><b>ONLINE</b></div></div>
              <div className="code-chip"><Icon name="terminal" size={17} /><code>secure_connection()</code></div>
            </div>
            <div className="visual-caption"><span>01</span><div>Infrastructure<br />Security</div><i /></div>
          </div>
        </div>
        <a href="#apropos" className="scroll-hint"><span>SCROLL</span><i /></a>
      </section>

      <section id="apropos" className="section about-section">
        <SectionTitle eyebrow="À propos" title="Comprendre. Construire. Sécuriser." />
        <div className="about-layout">
          <div className="about-story reveal">
            <p className="lead">Je transforme ma curiosité pour la technologie en <em>compétences concrètes</em> pour les infrastructures numériques.</p>
            <p>Passionné par l’informatique, les réseaux et la cybersécurité, je développe mes compétences dans l’administration des systèmes, la sécurisation des infrastructures et les technologies numériques.</p>
            <p>Curieux, rigoureux et motivé, je souhaite participer à des projets concrets, apprendre auprès de professionnels et évoluer durablement dans la sécurité informatique.</p>
            <a className="text-link" href="#contact">En savoir plus sur mon profil <Icon name="arrow" size={17} /></a>
          </div>
          <div className="values-grid">
            {[
              ['01', 'Réseaux', 'Concevoir des architectures claires, performantes et fiables.'],
              ['02', 'Sécurité', 'Comprendre les menaces pour mieux protéger les systèmes.'],
              ['03', 'Systèmes', 'Administrer Linux et Windows avec méthode et rigueur.'],
              ['04', 'Progression', 'Apprendre en continu par la pratique et la documentation.'],
            ].map(([n, title, text], index) => <article className="value-card reveal" style={{ transitionDelay: `${index * 70}ms` }} key={title}>
              <span>{n}</span><h3>{title}</h3><p>{text}</p>
            </article>)}
          </div>
        </div>
        <div className="stats-bar reveal">
          <div><strong>05</strong><span>Projets techniques</span></div>
          <div><strong>03</strong><span>Axes de spécialisation</span></div>
          <div><strong>03</strong><span>Engagements</span></div>
          <p><i /> Profil en développement continu</p>
        </div>
      </section>

      <section id="competences" className="section skills-section">
        <SectionTitle eyebrow="Expertise" title="Un socle technique en construction." text="Des compétences développées par la formation, la pratique en laboratoire et une veille constante." />
        <div className="skills-grid">
          {skills.map((skill, index) => <article className={`skill-card reveal ${index === 0 ? 'featured' : ''}`} key={skill.title} style={{ transitionDelay: `${index * 55}ms` }}>
            <div className="skill-top"><span className="skill-icon"><Icon name={skill.icon} size={23} /></span><small>0{index + 1}</small></div>
            <h3>{skill.title}</h3>
            <ul>{skill.items.map(item => <li key={item}><Icon name="check" size={15} />{item}</li>)}</ul>
            <div className="level"><span>{skill.level}</span><i><b style={{ width: `${[72, 58, 68, 42, 65][index]}%` }} /></i></div>
          </article>)}
        </div>
        <p className="level-note reveal"><Icon name="layers" size={17} /> Les indicateurs reflètent une progression personnelle, pas une certification de niveau.</p>
      </section>

      <section id="projets" className="section projects-section">
        <div className="projects-head">
          <SectionTitle eyebrow="Projets sélectionnés" title="Apprendre par la pratique." text="Des cas techniques conçus pour explorer les problématiques concrètes des réseaux et de leur sécurité." />
          <span className="project-count">05<br /><small>PROJETS</small></span>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => <article className={`project-card reveal project-${index + 1}`} key={project.id}>
            <div className="project-image">
              <img src={cyberNetwork} alt="" />
              <span className="project-number">{project.n}</span>
              <span className="project-icon"><Icon name={project.icon} size={28} /></span>
            </div>
            <div className="project-body">
              <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <button className="text-link" onClick={() => openProject(project)}>Voir le projet <Icon name="arrow" size={17} /></button>
            </div>
          </article>)}
        </div>
      </section>

      <DesignCases />

      <section id="parcours" className="section journey-section">
        <div className="journey-layout">
          <div className="journey-intro">
            <SectionTitle eyebrow="Parcours" title="Une trajectoire guidée par la curiosité." text="Formation universitaire et apprentissages complémentaires au service d’un objectif : devenir un professionnel des infrastructures sécurisées." />
            <div className="journey-quote reveal"><span>“</span><p>La sécurité n’est pas un produit, mais un processus.</p><small>— Une philosophie qui guide mon apprentissage</small></div>
          </div>
          <div className="timeline">
            {education.map((item, index) => <article className="timeline-item reveal" key={`${item.title}-${index}`} style={{ transitionDelay: `${index * 55}ms` }}>
              <span className="timeline-dot" />
              <div className="timeline-date">{item.date}</div>
              <div><small>{item.type}</small><h3>{item.title}</h3><p>{item.place}</p></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section experience-section">
        <SectionTitle eyebrow="Expériences & engagements" title="Des expériences qui façonnent mon profil." text="Au-delà de la technique, des rôles qui développent ma responsabilité, ma communication et mon sens du collectif." />
        <div className="experience-grid">
          {experiences.map((item, index) => <article className="experience-card reveal" key={item.role} style={{ transitionDelay: `${index * 70}ms` }}>
            <div className="experience-top"><span><Icon name={item.icon} size={22} /></span><small>0{index + 1}</small></div>
            <p className="org">{item.org}</p><h3>{item.role}</h3><p>{item.text}</p>
            <div className="tags">{item.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
          </article>)}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="contact-layout">
          <div className="contact-copy reveal">
            <span className="eyebrow"><span />Contact</span>
            <h2>Construisons quelque chose <em>d’utile.</em></h2>
            <p>Vous recherchez un stagiaire motivé ou souhaitez échanger autour des réseaux et de la cybersécurité ? Je serais ravi de vous lire.</p>
            <div className="contact-list">
              <a href="mailto:mamadoubabab03@gmail.com"><span><Icon name="mail" /></span><div><small>Email</small><b>mamadoubabab03@gmail.com</b></div></a>
              <div className="contact-phone-row">
                <a className="contact-phone-info" href="tel:+224626642147"><span><Icon name="phone" /></span><div><small>Téléphone</small><b>+224 626 642 147</b></div></a>
                <a className="whatsapp-button" href="https://wa.me/224626642147" target="_blank" rel="noreferrer noopener" aria-label="Écrire à Mamadou Baba Baldé sur WhatsApp"><Icon name="whatsapp" size={17} /><span>WhatsApp</span></a>
              </div>
              <div><span><Icon name="location" /></span><div><small>Localisation</small><b>Lambanyi, Conakry, Guinée</b></div></div>
            </div>
            <div className="socials">
              <span>RETROUVEZ-MOI</span>
              <a className="social-link" href="https://www.linkedin.com/in/mamadou-baaba-bald%C3%A9-a2924b358/" target="_blank" rel="noreferrer noopener" title="LinkedIn" aria-label="Profil LinkedIn"><Icon name="linkedin" size={19} /></a>
              <a className="social-link" href="https://github.com/Baaba216888" target="_blank" rel="noreferrer noopener" title="GitHub" aria-label="Profil GitHub"><Icon name="github" size={19} /></a>
            </div>
          </div>
          <form className="contact-form reveal" onSubmit={submitContact}>
            <div className="form-head"><div><small>NOUVEAU MESSAGE</small><h3>Discutons de votre projet.</h3></div><span><Icon name="arrow" /></span></div>
            <label>Votre nom<input name="name" type="text" placeholder="Ex. Fatou Diallo" required /></label>
            <label>Votre email<input name="email" type="email" placeholder="vous@entreprise.com" required /></label>
            <label>Votre message<textarea name="message" rows={4} placeholder="Parlez-moi de votre besoin ou de l’opportunité…" required /></label>
            <button className="button primary full" type="submit">Envoyer le message <Icon name="arrow" /></button>
            {sent && <p className="form-status"><Icon name="check" size={16} /> Votre application email va s’ouvrir avec le message préparé.</p>}
          </form>
        </div>
      </section>
    </main>

    <footer>
      <a className="brand" href="#accueil"><span>MBB</span><b>Mamadou Baba Baldé</b></a>
      <p>Étudiant en Réseaux & Cybersécurité</p>
      <a href="#accueil">Retour en haut <span>↑</span></a>
      <small>© 2026 Mamadou Baba Baldé. Conçu avec rigueur à Conakry.</small>
    </footer>

    {activeProject && <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title">
      <button className="modal-backdrop" aria-label="Fermer" onClick={closeProject} />
      <article>
        <button className="icon-button modal-close" onClick={closeProject} aria-label="Fermer"><Icon name="x" /></button>
        <div className="modal-visual"><img src={cyberNetwork} alt="" /><span>{activeProject.n}</span></div>
        <div className="modal-content">
          <span className="eyebrow"><span />Étude technique</span>
          <h2 id="project-title">{activeProject.title}</h2>
          <div className="tags">{activeProject.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <p>{activeProject.detail}</p>
          <h3>Axes de travail</h3>
          <ul>{activeProject.points.map(point => <li key={point}><Icon name="check" size={16} />{point}</li>)}</ul>
          <div className="modal-note"><Icon name="terminal" /><p><b>Contexte</b><br />Projet d’apprentissage et de mise en pratique en environnement de laboratoire.</p></div>
        </div>
      </article>
    </div>}
  </div>
}

export default App

