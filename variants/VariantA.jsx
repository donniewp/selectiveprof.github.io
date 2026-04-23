// variants/VariantA.jsx — Editorial minimalism
// Hero with rotating banner, 4 category cards, dual-path, products, academy, B2B, about

const aStyles = {
  // Hero
  hero: {
    position: 'relative',
    background: 'var(--cream)',
    padding: '0 0 0 0',
    borderBottom: '1px solid var(--line)',
  },
  heroGrid: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 1fr',
    minHeight: 640,
  },
  heroLeft: {
    padding: '80px 60px 60px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    borderRight: '1px solid var(--line)',
  },
  heroBadge: {
    display: 'inline-flex', alignItems: 'center', gap: 10,
    fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
    color: 'var(--accent)', fontWeight: 500,
  },
  heroDot: { width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' },
  heroHead: {
    fontFamily: 'var(--serif)', fontSize: 92, lineHeight: 0.98,
    fontWeight: 400, letterSpacing: '-0.02em', margin: '36px 0 28px',
  },
  heroHeadItalic: { fontStyle: 'italic', fontWeight: 300 },
  heroSub: {
    fontSize: 17, lineHeight: 1.55, color: 'var(--ink-3)',
    maxWidth: 460, marginBottom: 44,
  },
  heroCtas: { display: 'flex', gap: 14, marginBottom: 40 },
  heroMeta: {
    display: 'flex', gap: 40, paddingTop: 24, borderTop: '1px solid var(--line)',
  },
  heroMetaItem: { display: 'flex', flexDirection: 'column', gap: 4 },
  heroMetaNum: { fontFamily: 'var(--serif)', fontSize: 32, lineHeight: 1 },
  heroMetaLabel: { fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-4)' },
  heroRight: {
    position: 'relative', background: 'var(--ink)',
  },
  heroImage: {
    position: 'absolute', inset: 0,
  },
  heroRightOverlay: {
    position: 'absolute', bottom: 40, left: 40, right: 40,
    color: 'var(--cream)',
  },
  heroNav: {
    position: 'absolute', top: 40, right: 40,
    display: 'flex', gap: 10,
  },
  heroDots: {
    display: 'flex', gap: 6, marginBottom: 20,
  },
  heroDotItem: (active) => ({
    width: active ? 32 : 8, height: 2, background: active ? 'var(--cream)' : 'rgba(244,239,230,0.35)',
    transition: 'width 0.3s',
  }),

  // Categories row
  catStrip: {
    padding: '90px 0 100px',
    background: 'var(--cream)',
  },
  catHeader: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
    marginBottom: 48,
  },
  catTitle: {
    fontFamily: 'var(--serif)', fontSize: 48, lineHeight: 1, fontWeight: 400,
    letterSpacing: '-0.01em', margin: 0, maxWidth: 620,
  },
  catTabs: {
    display: 'flex', gap: 4, background: 'var(--paper)', padding: 4,
    border: '1px solid var(--line)',
  },
  catTab: (active) => ({
    padding: '10px 18px', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase',
    cursor: 'pointer', background: active ? 'var(--ink)' : 'transparent',
    color: active ? 'var(--cream)' : 'var(--ink-2)', border: 'none', fontWeight: 500,
  }),
  catGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 1, background: 'var(--line)',
    border: '1px solid var(--line)',
  },
  catCard: {
    background: 'var(--paper)', padding: '36px 28px 28px', cursor: 'pointer',
    display: 'flex', flexDirection: 'column', gap: 18, minHeight: 340,
    transition: 'background 0.2s',
    position: 'relative',
  },
  catCardIdx: {
    fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-4)', letterSpacing: '0.1em',
  },
  catCardImg: {
    height: 140, marginBottom: 8,
  },
  catCardTitle: {
    fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.05, fontWeight: 400,
    margin: 0, letterSpacing: '-0.01em',
  },
  catCardDesc: {
    fontSize: 13, color: 'var(--ink-3)', lineHeight: 1.5,
  },

  // Dual path
  dual: {
    background: 'var(--paper)',
    borderTop: '1px solid var(--line)',
    borderBottom: '1px solid var(--line)',
    padding: '110px 0',
  },
  dualGrid: {
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'var(--line)',
  },
  dualCol: {
    background: 'var(--paper)', padding: '60px 50px', minHeight: 520,
    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
  },
  dualIdx: {
    fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--accent)',
    marginBottom: 18, textTransform: 'uppercase',
  },
  dualTitle: {
    fontFamily: 'var(--serif)', fontSize: 56, lineHeight: 1.02, fontWeight: 400,
    letterSpacing: '-0.015em', margin: '0 0 20px',
  },
  dualBody: {
    fontSize: 15, color: 'var(--ink-3)', lineHeight: 1.6, maxWidth: 440,
  },
  dualImg: {
    height: 220, margin: '36px 0',
  },

  // Products
  prodSec: {
    padding: '110px 0',
    background: 'var(--cream)',
  },
  prodHead: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48,
  },
  prodTabs: {
    display: 'flex', gap: 24, marginTop: 20,
  },
  prodTab: (active) => ({
    fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase',
    color: active ? 'var(--ink)' : 'var(--ink-4)',
    borderBottom: active ? '1px solid var(--ink)' : '1px solid transparent',
    paddingBottom: 6, cursor: 'pointer', fontWeight: 500,
  }),
  prodGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'var(--line)',
    border: '1px solid var(--line)',
  },
  prodCard: {
    background: 'var(--paper)', padding: '20px 20px 24px',
    display: 'flex', flexDirection: 'column', gap: 8, cursor: 'pointer',
    transition: 'background 0.18s',
    position: 'relative',
  },
  prodImg: { height: 260, marginBottom: 14 },
  prodLine: { fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 500 },
  prodName: { fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.15, fontWeight: 400, margin: 0 },
  prodDesc: { fontSize: 12, color: 'var(--ink-4)', lineHeight: 1.45 },
  prodBot: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12,
    paddingTop: 12, borderTop: '1px solid var(--line-2)',
  },
  prodPrice: { fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 400 },
  prodVol: { fontSize: 11, color: 'var(--ink-4)', letterSpacing: '0.06em' },
  prodAdd: {
    width: 36, height: 36, border: '1px solid var(--ink)', background: 'transparent',
    cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    color: 'var(--ink)', transition: 'background 0.15s, color 0.15s',
  },
  prodBadge: {
    position: 'absolute', top: 16, right: 16, background: 'var(--ink)', color: 'var(--cream)',
    fontSize: 10, letterSpacing: '0.1em', padding: '4px 8px', textTransform: 'uppercase',
  },

  // Academy
  academy: {
    background: 'var(--ink)', color: 'var(--cream)',
    padding: '110px 0',
  },
  acaHead: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56,
  },
  acaTitle: {
    fontFamily: 'var(--serif)', fontSize: 72, lineHeight: 1, fontWeight: 400,
    letterSpacing: '-0.02em', margin: 0,
  },
  acaGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1,
    background: 'rgba(244,239,230,0.15)',
    border: '1px solid rgba(244,239,230,0.15)',
  },
  acaCard: {
    background: 'var(--ink)', padding: '40px 32px', minHeight: 380,
    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    cursor: 'pointer', transition: 'background 0.2s',
  },
  acaDate: {
    fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.15em', opacity: 0.6,
    textTransform: 'uppercase',
  },
  acaCourse: {
    fontFamily: 'var(--serif)', fontSize: 32, lineHeight: 1.1, fontWeight: 400,
    margin: '12px 0 18px', letterSpacing: '-0.01em',
  },
  acaMeta: {
    display: 'flex', flexDirection: 'column', gap: 10, marginTop: 'auto',
    fontSize: 13, opacity: 0.85,
  },
  acaLevel: (level) => ({
    display: 'inline-flex', padding: '4px 10px',
    fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase',
    border: '1px solid rgba(244,239,230,0.3)',
    color: level === 'Продвинутый' ? 'var(--accent)' : 'var(--cream)',
    alignSelf: 'flex-start', marginTop: 16,
  }),

  // B2B
  b2b: {
    padding: '110px 0',
    background: 'var(--cream)',
  },
  b2bGrid: {
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center',
  },
  b2bImg: { height: 540 },
  b2bTitle: {
    fontFamily: 'var(--serif)', fontSize: 72, lineHeight: 1, fontWeight: 400,
    letterSpacing: '-0.02em', margin: '0 0 28px',
  },
  b2bForm: {
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 36,
  },
  b2bInput: {
    padding: '16px 18px', background: 'transparent', border: '1px solid var(--line)',
    fontFamily: 'var(--sans)', fontSize: 14, outline: 'none', borderRadius: 0,
    transition: 'border-color 0.15s',
  },
  b2bPerks: {
    display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24, marginTop: 36,
  },
  b2bPerk: {
    display: 'flex', gap: 14, alignItems: 'flex-start',
    paddingTop: 20, borderTop: '1px solid var(--line)',
  },
  b2bPerkNum: {
    fontFamily: 'var(--serif)', fontSize: 36, color: 'var(--accent)', lineHeight: 1,
  },

  // About
  about: {
    background: 'var(--paper)', borderTop: '1px solid var(--line)',
    padding: '120px 0',
  },
  aboutGrid: {
    display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 80, alignItems: 'flex-start',
  },
  aboutLabel: {
    fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
    color: 'var(--ink-4)', marginBottom: 24,
  },
  aboutTitle: {
    fontFamily: 'var(--serif)', fontSize: 64, lineHeight: 1.02, fontWeight: 400,
    letterSpacing: '-0.02em', margin: '0 0 40px',
  },
  aboutBody: {
    fontSize: 17, lineHeight: 1.6, color: 'var(--ink-2)',
    columnCount: 2, columnGap: 40,
  },
};

// --- Hero banners
const HERO_BANNERS = [
  {
    kicker: 'Новая коллекция', title1: 'Reverso', title2: 'Restorative',
    italic: 'Restorative',
    sub: 'Семь средств для глубокого восстановления повреждённых волос. Плексирующая технология с кератином.',
    img: 'REVERSO · MODEL 01',
  },
  {
    kicker: 'Бестселлер', title1: 'Colorevo', title2: 'Окрашивание',
    italic: 'Окрашивание',
    sub: '140 оттенков итальянской стойкой краски. Профессиональная гамма для салонов и мастеров.',
    img: 'COLOREVO · PALETTE',
  },
  {
    kicker: 'Академия', title1: 'Семинар', title2: 'в Милане',
    italic: 'в Милане',
    sub: '12–14 июня. Мастер-класс по колористике от Giovanni Iovino. Открыта регистрация.',
    img: 'MILAN · SEMINAR 2026',
  },
  {
    kicker: 'Для партнёров', title1: 'Оптовые', title2: 'закупки',
    italic: 'закупки',
    sub: 'Прямые поставки от дистрибьютора. Цены для салонов и сетей. Индивидуальный менеджер.',
    img: 'B2B · WHOLESALE',
  },
];

const CATEGORY_CARDS = [
  { idx: '01', title: 'Окрашивание', desc: 'Краски, пигменты, осветлители. Профессиональная гамма из 140 оттенков.', img: 'OKRASHIVANIE' },
  { idx: '02', title: 'Уход', desc: 'Шампуни, маски, кондиционеры. Для всех типов волос и задач.', img: 'UKHOD' },
  { idx: '03', title: 'Стайлинг', desc: 'Муссы, лаки, воски. Укладка без компромиссов.', img: 'STYLING' },
  { idx: '04', title: 'Завивка', desc: 'Химическая и биозавивка. Долговременные укладки.', img: 'ZAVIVKA' },
  { idx: '05', title: 'Для мужчин', desc: 'Линейка мужского ухода и стайлинга. Борода и волосы.', img: 'MEN' },
];

const PRODUCTS = [
  { line: 'OnCare', name: 'Equilibrio\nShampoo', desc: 'Балансирующий шампунь', price: '1 480', vol: '250 мл', badge: null, img: 'EQUILIBRIO' },
  { line: 'Reverso', name: 'Restorative\nMask', desc: 'Восстанавливающая маска', price: '2 340', vol: '250 мл', badge: 'Новинка', img: 'RESTORATIVE' },
  { line: 'Hemp Sublime', name: 'Nourishing\nOil', desc: 'Питательное масло', price: '1 890', vol: '100 мл', badge: null, img: 'HEMP OIL' },
  { line: 'Colorevo', name: 'Permanent\n6.34', desc: 'Стойкая крем-краска', price: '780', vol: '100 мл', badge: null, img: 'COLOREVO 6.34' },
  { line: 'Artistic Flair', name: 'Strong\nMousse', desc: 'Мусс сильной фиксации', price: '1 120', vol: '250 мл', badge: null, img: 'MOUSSE' },
  { line: 'Powerplex', name: 'Bond\nBuilder', desc: 'Восстановитель связей', price: '3 240', vol: '500 мл', badge: 'Хит', img: 'POWERPLEX' },
  { line: 'No Yellow', name: 'Silver\nShampoo', desc: 'Нейтрализующий шампунь', price: '1 340', vol: '250 мл', badge: null, img: 'NO YELLOW' },
  { line: 'Risana', name: 'Scalp\nLotion', desc: 'Лосьон для кожи головы', price: '2 680', vol: '100 мл', badge: null, img: 'RISANA' },
];

const COURSES = [
  { date: '24–26 МАР', city: 'Москва', format: 'Офлайн', title: 'Колористика: база', level: 'Базовый', teacher: 'Анна Волкова', seats: '12 мест' },
  { date: '08 АПР', city: 'Онлайн', format: 'Онлайн', title: 'Plex-технологии восстановления', level: 'Продвинутый', teacher: 'Giovanni Iovino', seats: '∞' },
  { date: '15–17 МАЯ', city: 'Санкт-Петербург', format: 'Офлайн', title: 'Блонд без жёлтого', level: 'Продвинутый', teacher: 'Елена Маркова', seats: '8 мест' },
];

const VariantA = () => {
  const [megaOpen, setMegaOpen] = React.useState(false);
  const [heroIdx, setHeroIdx] = React.useState(0);
  const [catTab, setCatTab] = React.useState('categories');
  const [prodTab, setProdTab] = React.useState('new');

  React.useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % HERO_BANNERS.length), 6000);
    return () => clearInterval(t);
  }, []);

  const hero = HERO_BANNERS[heroIdx];

  return (
    <div>
      <Header onOpenMega={() => setMegaOpen(true)} megaOpen={megaOpen} onCloseMega={() => setMegaOpen(false)} />

      {/* HERO */}
      <section style={aStyles.hero}>
        <div style={aStyles.heroGrid}>
          <div style={aStyles.heroLeft}>
            <div>
              <div style={aStyles.heroBadge}>
                <span style={aStyles.heroDot} /> {hero.kicker}
              </div>
              <h1 style={aStyles.heroHead} className="fade-up" key={heroIdx}>
                {hero.title1}<br/>
                <span style={aStyles.heroHeadItalic}>{hero.italic}</span>
              </h1>
              <p style={aStyles.heroSub} key={'s' + heroIdx}>{hero.sub}</p>
              <div style={aStyles.heroCtas}>
                <a href="#" className="btn accent">Смотреть коллекцию {I.arrowLg}</a>
                <a href="#" className="btn ghost">В каталог</a>
              </div>
            </div>
            <div style={aStyles.heroMeta}>
              <div style={aStyles.heroMetaItem}>
                <div style={aStyles.heroMetaNum}>1985</div>
                <div style={aStyles.heroMetaLabel}>Италия · с</div>
              </div>
              <div style={aStyles.heroMetaItem}>
                <div style={aStyles.heroMetaNum}>14</div>
                <div style={aStyles.heroMetaLabel}>Линеек</div>
              </div>
              <div style={aStyles.heroMetaItem}>
                <div style={aStyles.heroMetaNum}>260+</div>
                <div style={aStyles.heroMetaLabel}>Средств</div>
              </div>
              <div style={aStyles.heroMetaItem}>
                <div style={aStyles.heroMetaNum}>3 400</div>
                <div style={aStyles.heroMetaLabel}>Салонов-партнёров</div>
              </div>
            </div>
          </div>
          <div style={aStyles.heroRight}>
            <div className="ph dark" style={aStyles.heroImage} data-label={hero.img} />
            <div style={aStyles.heroNav}>
              {HERO_BANNERS.map((_, i) => (
                <button key={i} onClick={() => setHeroIdx(i)} style={{
                  background: 'transparent', border: 'none', padding: 0, cursor: 'pointer',
                }}>
                  <div style={aStyles.heroDotItem(i === heroIdx)} />
                </button>
              ))}
            </div>
            <div style={aStyles.heroRightOverlay}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.2em', opacity: 0.7, marginBottom: 6 }}>
                {String(heroIdx + 1).padStart(2, '0')} / {String(HERO_BANNERS.length).padStart(2, '0')}
              </div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 18, fontStyle: 'italic', fontWeight: 300, opacity: 0.9 }}>
                «{hero.title1} {hero.title2}»
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={aStyles.catStrip}>
        <div className="container-wide">
          <div style={aStyles.catHeader}>
            <div>
              <div className="tiny" style={{ color: 'var(--accent)', marginBottom: 14 }}>— Каталог</div>
              <h2 style={aStyles.catTitle}>
                Выберите, что<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>удобнее</span>
              </h2>
            </div>
            <div style={aStyles.catTabs}>
              <button style={aStyles.catTab(catTab === 'categories')} onClick={() => setCatTab('categories')}>По категориям</button>
              <button style={aStyles.catTab(catTab === 'lines')} onClick={() => setCatTab('lines')}>По линейкам</button>
              <button style={aStyles.catTab(catTab === 'tasks')} onClick={() => setCatTab('tasks')}>По задачам</button>
            </div>
          </div>
          <div style={aStyles.catGrid}>
            {(catTab === 'categories' ? CATEGORY_CARDS :
              catTab === 'lines' ? LINES.slice(0, 5).map((l, i) => ({ idx: String(i+1).padStart(2,'0'), title: l.name, desc: l.note + ' · ' + l.count + ' средств', img: l.name.toUpperCase() })) :
              HAIR_TYPES.slice(0, 5).map((l, i) => ({ idx: String(i+1).padStart(2,'0'), title: l.name, desc: l.count + ' подходящих средств', img: l.name.toUpperCase() }))
            ).map((c) => (
              <div key={c.idx + c.title} style={aStyles.catCard} className="card-hover"
                   onMouseEnter={e => e.currentTarget.style.background = 'var(--cream-2)'}
                   onMouseLeave={e => e.currentTarget.style.background = 'var(--paper)'}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span style={aStyles.catCardIdx}>{c.idx}</span>
                  <span style={{ ...aStyles.catCardIdx, color: 'var(--ink)' }}>{I.plus}</span>
                </div>
                <div className="ph" style={aStyles.catCardImg} data-label={c.img} />
                <h3 style={aStyles.catCardTitle}>{c.title}</h3>
                <p style={aStyles.catCardDesc}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DUAL PATH */}
      <section style={aStyles.dual}>
        <div className="container-wide">
          <div style={aStyles.dualGrid}>
            <div style={aStyles.dualCol}>
              <div>
                <div style={aStyles.dualIdx}>— 01 · Путь эксперта</div>
                <h2 style={aStyles.dualTitle}>
                  Новинки<br/>
                  <span style={{ fontStyle: 'italic', fontWeight: 300 }}>сезона</span>
                </h2>
                <p style={aStyles.dualBody}>
                  Сразу к продуктам. Три свежие коллекции, оптимизированные под запросы 2026 года — от восстановления до пигментирования.
                </p>
              </div>
              <div className="ph" style={aStyles.dualImg} data-label="NEW RELEASES · PRODUCT GRID" />
              <a href="#" className="arr">Смотреть все новинки <span className="a">{I.arrowLg}</span></a>
            </div>
            <div style={aStyles.dualCol}>
              <div>
                <div style={aStyles.dualIdx}>— 02 · Путь бренда</div>
                <h2 style={aStyles.dualTitle}>
                  История,<br/>
                  <span style={{ fontStyle: 'italic', fontWeight: 300 }}>стиль, тренды</span>
                </h2>
                <p style={aStyles.dualBody}>
                  Философия Selective, съёмки сезонных трендов, мастер-классы и редакционный контент. Для тех, кто задаёт направление.
                </p>
              </div>
              <div className="ph" style={aStyles.dualImg} data-label="EDITORIAL · SS26 CAMPAIGN" />
              <a href="#" className="arr">Смотреть редакцию <span className="a">{I.arrowLg}</span></a>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section style={aStyles.prodSec}>
        <div className="container-wide">
          <div style={aStyles.prodHead}>
            <div>
              <div className="tiny" style={{ color: 'var(--accent)', marginBottom: 14 }}>— Бестселлеры</div>
              <h2 style={aStyles.catTitle}>
                Популярные<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>средства</span>
              </h2>
              <div style={aStyles.prodTabs}>
                <span style={aStyles.prodTab(prodTab === 'new')} onClick={() => setProdTab('new')}>Новинки</span>
                <span style={aStyles.prodTab(prodTab === 'hit')} onClick={() => setProdTab('hit')}>В тренде</span>
                <span style={aStyles.prodTab(prodTab === 'sale')} onClick={() => setProdTab('sale')}>Распродажа</span>
              </div>
            </div>
            <a href="#" className="arr">Весь каталог · 260 <span className="a">{I.arrowLg}</span></a>
          </div>
          <div style={aStyles.prodGrid}>
            {PRODUCTS.map(p => (
              <div key={p.name} style={aStyles.prodCard}
                   onMouseEnter={e => e.currentTarget.style.background = 'var(--cream-2)'}
                   onMouseLeave={e => e.currentTarget.style.background = 'var(--paper)'}>
                {p.badge ? <span style={aStyles.prodBadge}>{p.badge}</span> : null}
                <div className="ph" style={aStyles.prodImg} data-label={p.img} />
                <div style={aStyles.prodLine}>{p.line}</div>
                <h3 style={aStyles.prodName}>{p.name.split('\n').map((line, i) => <span key={i}>{line}<br/></span>)}</h3>
                <p style={aStyles.prodDesc}>{p.desc}</p>
                <div style={aStyles.prodBot}>
                  <div>
                    <div style={aStyles.prodPrice}>{p.price} ₽</div>
                    <div style={aStyles.prodVol}>{p.vol}</div>
                  </div>
                  <button style={aStyles.prodAdd}
                          onMouseEnter={e => { e.currentTarget.style.background = 'var(--ink)'; e.currentTarget.style.color = 'var(--cream)'; }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--ink)'; }}>
                    {I.plus}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMY */}
      <section style={aStyles.academy}>
        <div className="container-wide">
          <div style={aStyles.acaHead}>
            <div>
              <div className="tiny" style={{ color: 'var(--accent)', marginBottom: 14 }}>— Академия Selective</div>
              <h2 style={aStyles.acaTitle}>
                Обучение для<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>мастеров и салонов</span>
              </h2>
            </div>
            <div style={{ maxWidth: 320, fontSize: 14, opacity: 0.75, lineHeight: 1.6 }}>
              После обучения — сертификация, поддержка и доступ к закрытым мероприятиям.
            </div>
          </div>
          <div style={aStyles.acaGrid}>
            {COURSES.map((c, i) => (
              <div key={c.title} style={aStyles.acaCard}
                   onMouseEnter={e => e.currentTarget.style.background = '#1f1c18'}
                   onMouseLeave={e => e.currentTarget.style.background = 'var(--ink)'}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={aStyles.acaDate}>{c.date}</span>
                    <span style={aStyles.acaDate}>{String(i + 1).padStart(2, '0')} / 12</span>
                  </div>
                  <h3 style={aStyles.acaCourse}>{c.title}</h3>
                  <div style={aStyles.acaLevel(c.level)}>{c.level}</div>
                </div>
                <div style={aStyles.acaMeta}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(244,239,230,0.15)', paddingTop: 12 }}>
                    <span style={{ opacity: 0.6 }}>Формат</span><span>{c.format} · {c.city}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ opacity: 0.6 }}>Преподаватель</span><span>{c.teacher}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ opacity: 0.6 }}>Мест</span><span style={{ color: 'var(--accent)' }}>{c.seats}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 48, display: 'flex', justifyContent: 'center' }}>
            <a href="#" className="btn" style={{ background: 'var(--accent)', borderColor: 'var(--accent)' }}>
              Все курсы и семинары {I.arrowLg}
            </a>
          </div>
        </div>
      </section>

      {/* B2B */}
      <section style={aStyles.b2b}>
        <div className="container-wide">
          <div style={aStyles.b2bGrid}>
            <div className="ph" style={aStyles.b2bImg} data-label="SALON · PARTNER NETWORK" />
            <div>
              <div className="tiny" style={{ color: 'var(--accent)', marginBottom: 14 }}>— Сотрудничество</div>
              <h2 style={aStyles.b2bTitle}>
                Стать партнёром<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>и заказать оптом</span>
              </h2>
              <p style={{ fontSize: 17, color: 'var(--ink-3)', lineHeight: 1.6, maxWidth: 520 }}>
                Прямые поставки от официального дистрибьютора. Цены для салонов, сетей и частных мастеров. Индивидуальный менеджер и обучение.
              </p>

              <div style={aStyles.b2bPerks}>
                <div style={aStyles.b2bPerk}>
                  <div style={aStyles.b2bPerkNum}>—30%</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>От розничных цен</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-4)', lineHeight: 1.5 }}>Для салонов и мастеров с сертификатом</div>
                  </div>
                </div>
                <div style={aStyles.b2bPerk}>
                  <div style={aStyles.b2bPerkNum}>48ч</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>Отгрузка заказа</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-4)', lineHeight: 1.5 }}>Со склада в Москве, по всей России</div>
                  </div>
                </div>
              </div>

              <form style={aStyles.b2bForm} onSubmit={e => e.preventDefault()}>
                <input style={aStyles.b2bInput} placeholder="Имя" />
                <input style={aStyles.b2bInput} placeholder="Телефон" />
                <input style={{ ...aStyles.b2bInput, gridColumn: '1 / -1' }} placeholder="Салон / Компания" />
                <button type="submit" className="btn accent" style={{ gridColumn: '1 / -1', justifyContent: 'center', padding: 18 }}>
                  Оставить заявку {I.arrowLg}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section style={aStyles.about}>
        <div className="container-wide">
          <div style={aStyles.aboutGrid}>
            <div>
              <div style={aStyles.aboutLabel}>— О бренде</div>
              <div className="ph" style={{ height: 420 }} data-label="CESENA · ITALY · MANUFACTURE" />
            </div>
            <div>
              <h2 style={aStyles.aboutTitle}>
                Итальянская<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>лаборатория</span><br/>
                с 1985 года
              </h2>
              <div style={aStyles.aboutBody}>
                <p style={{ margin: '0 0 18px' }}>
                  Selective Professional — семейная марка из Чезены, которая производит профессиональную косметику для волос уже сорок лет. Всё — от формул до упаковки — разрабатывается и выпускается на единственной фабрике в Италии.
                </p>
                <p style={{ margin: '0 0 18px' }}>
                  Каждое средство проходит лабораторные и салонные испытания. Мы сотрудничаем с ведущими мастерами Европы — они помогают адаптировать продукты под реальные задачи колористов и стилистов.
                </p>
                <p style={{ margin: 0 }}>
                  Философия Selective — в точности и уважении к натуре волоса. Плексирующие технологии, растительные экстракты и деликатные пигменты — без компромиссов между эффективностью и бережностью.
                </p>
              </div>
              <div style={{ marginTop: 48, display: 'flex', gap: 16 }}>
                <a href="#" className="btn">Подробнее о Selective {I.arrowLg}</a>
                <a href="#" className="btn ghost">Производство</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

window.VariantA = VariantA;
