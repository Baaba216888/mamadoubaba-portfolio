import { useEffect, useState } from 'react'
import './design-cases.css'

type CaseId = 'konta' | 'sana' | 'signal'

type CaseStudy = {
  id: CaseId
  number: string
  title: string
  category: string
  summary: string
  context: string
  principles: string[]
}

const caseStudies: CaseStudy[] = [
  {
    id: 'konta',
    number: '01',
    title: 'Konta',
    category: 'Fintech · Mobile',
    summary: 'Un portefeuille mobile conçu pour rendre chaque transfert clair avant confirmation.',
    context: 'Concept personnel. Le scénario explore un parcours où le destinataire, les frais de démonstration et le montant total restent visibles avant validation.',
    principles: ['Rendre les frais visibles avant l’action', 'Confirmer clairement le destinataire', 'Afficher un reçu simple après le transfert'],
  },
  {
    id: 'sana',
    number: '02',
    title: 'Sana',
    category: 'Santé · Service mobile',
    summary: 'Une prise de rendez-vous simple, du choix du service jusqu’à la confirmation.',
    context: 'Concept personnel. L’exercice porte sur un parcours de réservation mobile avec des informations de rendez-vous faciles à relire.',
    principles: ['Réduire les étapes de réservation', 'Montrer les créneaux disponibles sans ambiguïté', 'Garder les détails du rendez-vous accessibles'],
  },
  {
    id: 'signal',
    number: '03',
    title: 'Signal',
    category: 'SaaS · Cybersécurité',
    summary: 'Un tableau de bord SOC qui aide à repérer les alertes et à prioriser l’investigation.',
    context: 'Concept personnel. Les données affichées sont fictives. Le projet explore une hiérarchie claire entre état global, alertes récentes et détails d’incident.',
    principles: ['Faire ressortir les alertes prioritaires', 'Séparer état, gravité et statut de traitement', 'Permettre d’ouvrir rapidement une investigation'],
  },
]

function KontaArtwork() {
  return <div className="mock-phone konta-phone" aria-label="Aperçu du portefeuille mobile Konta">
    <div className="mock-status"><span>9:41</span><span>●  ▰  ▰</span></div>
    <div className="mock-top"><strong>konta<span>•</span></strong><b className="mock-avatar">M</b></div>
    <p className="mock-greeting">Bonjour, Mariama <span>✦</span></p>
    <div className="konta-balance"><small>Solde disponible</small><strong>1 250 000 <i>GNF</i></strong><span>Compte principal <b>•• 4821</b></span><div className="konta-orb" /></div>
    <div className="mock-actions"><span><b>↗</b>Envoyer</span><span><b>＋</b>Recharger</span><span><b>↙</b>Retirer</span></div>
    <div className="mock-list-head"><b>Activité récente</b><small>Tout voir</small></div>
    <div className="mock-transaction"><i>AD</i><span><b>Aminata Diallo</b><small>Transfert envoyé · 14:22</small></span><strong>− 85 000</strong></div>
    <div className="mock-transaction"><i className="green">F</i><span><b>Fouta Market</b><small>Paiement · Hier</small></span><strong>− 32 500</strong></div>
    <div className="mock-nav"><b>Accueil</b><span>Cartes</span><span>Activité</span><span>Profil</span></div>
  </div>
}

function SanaArtwork() {
  return <div className="mock-phone sana-phone" aria-label="Aperçu de la réservation santé Sana">
    <div className="mock-status"><span>9:41</span><span>●  ▰  ▰</span></div>
    <div className="sana-header"><span className="sana-mark">s</span><div><small>VOTRE ESPACE SANTÉ</small><b>Bonjour, Aïssatou</b></div><i>AD</i></div>
    <div className="sana-search">⌕ <span>Rechercher un service ou un praticien</span></div>
    <div className="sana-title"><b>Prendre rendez-vous</b><small>Étape 2 sur 3</small></div>
    <div className="sana-doctor"><div className="doctor-avatar">DB</div><div><small>CONSULTATION GÉNÉRALE</small><b>Dr. Barry Diallo</b><span>Centre Sana · 4,8 ★</span></div><b className="doctor-arrow">›</b></div>
    <div className="sana-day"><small>JEU. 18 JUIN</small><b>Choisir un créneau</b></div>
    <div className="sana-times"><span>09:30</span><b>10:30</b><span>11:00</span><span>14:00</span></div>
    <div className="sana-confirm">Confirmer le rendez-vous <b>→</b></div>
    <div className="sana-foot">Informations du rendez-vous vérifiables avant confirmation.</div>
  </div>
}

function SignalArtwork() {
  return <div className="signal-window" aria-label="Aperçu du tableau de bord Signal SOC">
    <div className="signal-side"><strong><i>◉</i> signal</strong><small>WORKSPACE</small><span className="active">▦ &nbsp; Vue générale</span><span>◉ &nbsp; Alertes <b>08</b></span><span>⌘ &nbsp; Actifs</span><span>▤ &nbsp; Rapports</span><div className="signal-profile"><i>MB</i><span>Mamadou Baldé<small>Analyste</small></span></div></div>
    <div className="signal-main"><div className="signal-head"><div><small>JEUDI 18 JUIN 2026</small><b>Vue générale</b></div><span>7 derniers jours　⌄</span></div>
      <div className="signal-stats"><div><small>ALERTES OUVERTES</small><b>08 <i>+2</i></b><span>vs période précédente</span></div><div><small>MENACES CRITIQUES</small><b>02 <i className="hot">À traiter</i></b><span>1 nécessite une action</span></div><div><small>ACTIFS SURVEILLÉS</small><b>124</b><span>Tout est connecté</span></div></div>
      <div className="signal-chart"><div><b>Activité de sécurité</b><small>Événements détectés</small></div><div className="chart-lines"><i /><i /><i /><span /></div></div>
      <div className="signal-alerts"><div className="signal-alert-head"><b>Alertes récentes</b><small>Voir toutes les alertes →</small></div><div className="alert-row"><i className="critical" /><span><b>Connexion inhabituelle</b><small>srv-auth-02 · Il y a 4 min</small></span><strong>Critique</strong></div><div className="alert-row"><i className="warning" /><span><b>Échecs d’authentification répétés</b><small>vpn-gateway · Il y a 18 min</small></span><strong className="medium">Élevée</strong></div></div>
    </div>
  </div>
}

function KontaDemo() {
  const [step, setStep] = useState<'home' | 'send' | 'done'>('home')
  const [amount, setAmount] = useState('250000')
  const numericAmount = Number(amount) || 0
  const fee = Math.round(numericAmount * 0.01)
  const formatted = new Intl.NumberFormat('fr-FR').format(numericAmount)
  const formattedFee = new Intl.NumberFormat('fr-FR').format(fee)
  const total = new Intl.NumberFormat('fr-FR').format(numericAmount + fee)

  return <div className="demo-device konta-demo">
    <div className="demo-status"><span>9:41</span><span>●　▰　▰</span></div>
    {step === 'home' && <>
      <div className="demo-top"><b>konta<span>•</span></b><i>M</i></div>
      <p className="demo-greeting">Bonjour, Mariama</p>
      <div className="demo-balance"><small>Solde disponible</small><strong>1 250 000</strong><span>GNF　·　Compte principal</span><i /></div>
      <div className="demo-label">Actions rapides</div>
      <div className="demo-action-row"><button onClick={() => setStep('send')}><b>↗</b>Envoyer</button><button><b>＋</b>Recharger</button><button><b>↙</b>Retirer</button></div>
      <div className="demo-list-title"><b>Activité récente</b><small>Tout voir</small></div>
      <div className="demo-row"><i>AD</i><span><b>Aminata Diallo</b><small>Transfert envoyé</small></span><strong>− 85 000</strong></div>
      <div className="demo-row"><i className="demo-green">F</i><span><b>Fouta Market</b><small>Paiement · Hier</small></span><strong>− 32 500</strong></div>
      <div className="demo-nav"><b>Accueil</b><span>Cartes</span><span>Activité</span><span>Profil</span></div>
    </>}
    {step === 'send' && <>
      <button className="demo-back" onClick={() => setStep('home')}>← <span>Retour</span></button>
      <div className="demo-send-head"><small>ÉTAPE 2 SUR 3</small><h3>Envoyer de l’argent</h3><p>Vérifie le destinataire et le montant.</p></div>
      <div className="demo-recipient"><i>AD</i><span><b>Aminata Diallo</b><small>+224 621 00 00 00</small></span><em>Modifier</em></div>
      <label className="demo-amount-label" htmlFor="demo-amount">Montant à envoyer</label>
      <div className="demo-amount"><input id="demo-amount" inputMode="numeric" value={amount} onChange={event => setAmount(event.target.value.replace(/\D/g, ''))} /><span>GNF</span></div>
      <div className="demo-fee"><span>Frais de démonstration <b>1 %</b></span><strong>{formattedFee} GNF</strong></div>
      <div className="demo-total"><span>Le destinataire reçoit</span><strong>{formatted} GNF</strong></div>
      <div className="demo-total final"><span>Total débité</span><strong>{total} GNF</strong></div>
      <button className="demo-primary" disabled={numericAmount <= 0} onClick={() => setStep('done')}>Confirmer le transfert <span>→</span></button>
      <small className="demo-hint">Aucun paiement réel n’est effectué.</small>
    </>}
    {step === 'done' && <>
      <button className="demo-back" onClick={() => setStep('home')}>← <span>Accueil</span></button>
      <div className="demo-success"><i>✓</i><small>TRANSFERT TERMINÉ</small><h3>Envoyé avec succès</h3><strong>{formatted} GNF</strong><p>à Aminata Diallo</p></div>
      <div className="demo-receipt"><span>Référence <b>KT-204817</b></span><span>Frais <b>{formattedFee} GNF</b></span><span>Date <b>18 juin · 09:41</b></span></div>
      <button className="demo-primary">Partager le reçu <span>↗</span></button>
      <button className="demo-secondary" onClick={() => setStep('home')}>Retour à l’accueil</button>
    </>}
  </div>
}

function SanaDemo() {
  const [time, setTime] = useState('10:30')
  const [booked, setBooked] = useState(false)
  return <div className="demo-device sana-demo">
    <div className="demo-status"><span>9:41</span><span>●　▰　▰</span></div>
    {booked ? <div className="sana-done"><i>✓</i><small>RENDEZ-VOUS CONFIRMÉ</small><h3>C’est noté, Aïssatou.</h3><p>Dr. Barry Diallo<br />Jeudi 18 juin à {time}</p><button onClick={() => setBooked(false)}>Voir le rendez-vous</button></div> : <>
      <div className="sana-demo-top"><span>s</span><b>Sana</b><i>AD</i></div>
      <p className="sana-demo-intro">Bonjour, Aïssatou</p><h3>Votre santé, à portée de main.</h3>
      <div className="sana-demo-search">Rechercher un service ou un praticien</div>
      <div className="sana-demo-label"><b>Rendez-vous à venir</b><small>Voir tout</small></div>
      <div className="sana-appointment"><i>DB</i><span><b>Dr. Barry Diallo</b><small>Consultation générale</small><em>Jeu. 18 juin · 10:30</em></span><strong>›</strong></div>
      <div className="sana-demo-label"><b>Prendre rendez-vous</b><small>Choisir un créneau</small></div>
      <div className="sana-service"><span>✚</span><b>Consultation générale</b><i>→</i></div>
      <div className="sana-date"><span>JEU. 18 JUIN</span><b>Disponible aujourd’hui</b></div>
      <div className="sana-time-list">{['09:30', '10:30', '11:00'].map(value => <button className={time === value ? 'selected' : ''} onClick={() => setTime(value)} key={value}>{value}</button>)}</div>
      <button className="sana-book" onClick={() => setBooked(true)}>Confirmer {time} <span>→</span></button>
      <small className="sana-demo-note">Concept fictif · données de démonstration</small>
    </>}
  </div>
}

function SignalDemo() {
  const [tab, setTab] = useState('Vue générale')
  const [selected, setSelected] = useState('')
  const tabs = ['Vue générale', 'Alertes', 'Actifs']
  return <div className="signal-demo">
    <aside><b><i>◉</i> signal</b><small>ESPACE DE TRAVAIL</small>{tabs.map((item, index) => <button className={tab === item ? 'active' : ''} onClick={() => setTab(item)} key={item}><span>{['▦', '◉', '⌘'][index]}</span>{item}{item === 'Alertes' && <i>08</i>}</button>}<div className="signal-demo-user"><i>MB</i><span>Mamadou Baldé<small>Analyste</small></span></div></aside>
    <div className="signal-demo-main"><div className="signal-demo-heading"><div><small>SOC / {tab.toUpperCase()}</small><h3>{tab}</h3></div><button>7 derniers jours⌄</button></div>
      <div className="signal-demo-stats"><article><small>ALERTES OUVERTES</small><b>08 <em>+2</em></b><span>vs période précédente</span></article><article><small>MENACES CRITIQUES</small><b>02 <em className="critical-text">À traiter</em></b><span>1 nécessite une action</span></article><article><small>ACTIFS SURVEILLÉS</small><b>124</b><span>Tout est connecté</span></article></div>
      <div className="signal-demo-chart"><header><b>Activité de sécurité</b><small>Événements détectés</small></header><div className="signal-line-chart"><span /><i /><b /><em /><strong /></div><footer><span>08:00</span><span>12:00</span><span>16:00</span><span>20:00</span></footer></div>
      <div className="signal-demo-alerts"><header><b>{tab === 'Actifs' ? 'Actifs récents' : 'Alertes récentes'}</b><small>Priorité élevée</small></header>
        <button onClick={() => setSelected(selected === 'login' ? '' : 'login')}><i className="alert-dot red" /><span><b>Connexion inhabituelle</b><small>srv-auth-02 · Il y a 4 min</small></span><em>Critique</em></button>
        <button onClick={() => setSelected(selected === 'vpn' ? '' : 'vpn')}><i className="alert-dot orange" /><span><b>Échecs d’authentification répétés</b><small>vpn-gateway · Il y a 18 min</small></span><em className="orange-text">Élevée</em></button>
        {selected && <p className="signal-detail">Incident sélectionné · statut : en investigation</p>}
      </div>
    </div>
  </div>
}

function ProjectDemo({ id }: { id: CaseId }) {
  if (id === 'konta') return <KontaDemo />
  if (id === 'sana') return <SanaDemo />
  return <SignalDemo />
}

export default function DesignCases() {
  const [active, setActive] = useState<CaseStudy | null>(null)
  useEffect(() => {
    if (!active) return
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setActive(null)
    document.addEventListener('keydown', closeOnEscape)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', closeOnEscape); document.body.style.overflow = previous }
  }, [active])

  return <section className="section design-section" id="design" aria-labelledby="design-title">
    <div className="section-heading reveal">
      <span className="eyebrow"><span />Design UI/UX · Concepts personnels</span>
      <h2 id="design-title">Explorer. Simplifier. Concevoir.</h2>
      <p>Trois terrains de produit pour travailler des interfaces mobile et web, avec des scénarios et des données fictifs.</p>
    </div>
    <div className="design-grid">
      {caseStudies.map((item, index) => <article className={'design-card reveal design-card-' + item.id} key={item.id} style={{ transitionDelay: (index * 70) + 'ms' }}>
        <div className="design-card-visual"><span className="design-card-number">{item.number}</span><ProjectArtwork id={item.id} /><span className="design-card-category">{item.category}</span></div>
        <div className="design-card-copy"><span className="design-kicker">CONCEPT UI/UX · 2026</span><h3>{item.title}</h3><p>{item.summary}</p><button className="text-link" onClick={() => setActive(item)}>Découvrir le cas <span>↗</span></button></div>
      </article>)}
    </div>
    <p className="design-note">Projets de concept — aucune entreprise cliente ni donnée réelle n’est représentée.</p>
    {active && <div className="design-layer" role="dialog" aria-modal="true" aria-labelledby="design-modal-title">
      <button className="design-backdrop" aria-label="Fermer l’étude de cas" onClick={() => setActive(null)} />
      <article className="design-dialog">
        <button className="design-close" onClick={() => setActive(null)} aria-label="Fermer">×</button>
        <header className="design-dialog-head"><div><span className="eyebrow"><span />Étude de cas · {active.category}</span><h2 id="design-modal-title">{active.title}</h2><p>{active.summary}</p></div><span className="design-case-num">{active.number}</span></header>
        <div className="design-dialog-body">
          <div className="design-case-copy"><span className="design-kicker">INTENTION DE CONCEPTION</span><p>{active.context}</p><h3>Principes explorés</h3><ul>{active.principles.map((point, i) => <li key={point}><b>0{i + 1}</b><span>{point}</span></li>)}</ul><div className="design-disclaimer">Prototype d’exploration interactif. Aucune transaction, réservation ni action de sécurité réelle n’est effectuée.</div></div>
          <div className={'design-live-preview preview-' + active.id}><ProjectDemo id={active.id} /><p>Prototype interactif · Scénario fictif</p></div>
        </div>
      </article>
    </div>}
  </section>
}

function ProjectArtwork({ id }: { id: CaseId }) {
  if (id === 'konta') return <KontaArtwork />
  if (id === 'sana') return <SanaArtwork />
  return <SignalArtwork />
}
