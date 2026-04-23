// variants/Mobile.jsx — Mobile version (variant A translated for phone)
// Rendered inside a phone frame on the canvas.

const mStyles = {
  root: { background: 'var(--cream)', minHeight: '100%' },
  topbar: { background: 'var(--ink)', color: 'var(--cream)', padding: '8px 16px', fontSize: 10, letterSpacing: '0.1em', display: 'flex', justifyContent: 'space-between' },
  header: { borderBottom: '1px solid var(--line)', padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--cream)', position: 'sticky', top: 0, zIndex: 10 },
  logo: { fontFamily: 'var(--serif)', fontSize: 20, display: 'flex', alignItems: 'center', gap: 6 },
  dot: { width: 7, height: 7, background: 'var(--accent)', borderRadius: '50%' },
  iconrow: { display: 'flex', gap: 10 },
  iconBtn: { width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', color: 'var(--ink)', position: 'relative' },
  hero: { padding: '20px 16px 24px', borderBottom: '1px solid var(--line)' },
  heroKicker: { fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12, fontWeight: 500 },
  heroTitle: { fontFamily: 'var(--serif)', fontSize: 44, lineHeight: 0.98, letterSpacing: '-0.02em', margin: '0 0 14px', fontWeight: 400 },
  heroImg: { height: 320, margin: '18px -16px 0' },
  heroCtas: { display: 'grid', gap: 8, marginTop: 18 },
  catSec: { padding: '40px 16px', borderBottom: '1px solid var(--line)' },
  secLabel: { fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12, fontWeight: 500 },
  secTitle: { fontFamily: 'var(--serif)', fontSize: 32, lineHeight: 1, fontWeight: 400, letterSpacing: '-0.015em', margin: '0 0 22px' },
  // Compact tiles — 4 visible on one screen
  catTiles: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 },
  catTile: { background: 'var(--paper)', border: '1px solid var(--line)', padding: '14px 12px', minHeight: 130, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer' },
  catTileImg: { height: 58, marginBottom: 10 },
  catTileName: { fontFamily: 'var(--serif)', fontSize: 16, fontWeight: 400, margin: 0 },
  catTileIdx: { fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--ink-4)', letterSpacing: '0.1em' },
  dual: { padding: '48px 16px', background: 'var(--paper)', borderBottom: '1px solid var(--line)' },
  dualCard: { padding: '24px 0', borderBottom: '1px solid var(--line)' },
  prodScroll: { margin: '0 -16px', padding: '0 16px 8px', overflowX: 'auto', display: 'flex', gap: 12, scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' },
  prodCard: { flex: '0 0 180px', background: 'var(--paper)', border: '1px solid var(--line)', padding: 10, scrollSnapAlign: 'start' },
  aca: { background: 'var(--ink)', color: 'var(--cream)', padding: '48px 16px' },
  acaCard: { background: '#1f1c18', padding: 18, marginBottom: 10 },
  b2b: { background: 'var(--accent)', color: 'var(--cream)', padding: '48px 16px' },
  navBottom: { position: 'sticky', bottom: 0, background: 'var(--cream)', borderTop: '1px solid var(--line)', padding: '10px 16px 14px', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4, zIndex: 10 },
  navItem: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, fontSize: 9, letterSpacing: '0.06em', color: 'var(--ink)', textDecoration: 'none' },
};

const MobileHome = () => {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const MobileMenu = () => (
    <div style={{ position: 'absolute', inset: 0, background: 'var(--cream)', zIndex: 100, display: 'flex', flexDirection: 'column' }}>
      <div style={mStyles.header}>
        <div style={mStyles.logo}><span style={mStyles.dot}/><span>Selective</span></div>
        <button style={mStyles.iconBtn} onClick={() => setMenuOpen(false)}>{I.close}</button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 20px' }}>
        <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--ink-4)', marginBottom: 18 }}>Меню</div>
        {['Где купить','Каталог','Академия','О бренде','Новости','Контакты'].map(x => (
          <a key={x} href="#" style={{ display: 'flex', justifyContent: 'space-between', padding: '18px 0', borderBottom: '1px solid var(--line-2)', fontFamily: 'var(--serif)', fontSize: 28, color: 'var(--ink)', textDecoration: 'none', fontWeight: 400 }}>
            <span>{x}</span><span>{I.arrow}</span>
          </a>
        ))}
        <a href="#" className="btn accent" style={{ justifyContent: 'center', marginTop: 24, width: '100%' }}>Обратная связь {I.arrowLg}</a>
        <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--line-2)', fontSize: 13, color: 'var(--ink-3)', lineHeight: 1.7 }}>
          +7 (495) 123-45-67<br/>info@selectiveprofessional.ru
        </div>
      </div>
    </div>
  );

  return (
    <div style={mStyles.root}>
      {menuOpen && <MobileMenu />}
      <div style={mStyles.topbar}>
        <span style={{ opacity: 0.7 }}>Доставка от 5 000 ₽</span>
        <span style={{ opacity: 0.7 }}>Москва</span>
      </div>
      <div style={mStyles.header}>
        <button style={mStyles.iconBtn} onClick={() => setMenuOpen(true)}>{I.menu}</button>
        <div style={mStyles.logo}><span style={mStyles.dot}/><span>Selective</span></div>
        <div style={mStyles.iconrow}>
          <button style={mStyles.iconBtn}>{I.search}</button>
          <button style={mStyles.iconBtn}>
            {I.bag}
            <span style={{ position: 'absolute', top: 4, right: 4, background: 'var(--accent)', color: 'white', fontSize: 8, borderRadius: '50%', width: 13, height: 13, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>2</span>
          </button>
        </div>
      </div>

      {/* HERO */}
      <section style={mStyles.hero}>
        <div style={mStyles.heroKicker}>— Новая коллекция</div>
        <h1 style={mStyles.heroTitle}>Reverso<br/><span style={{ fontStyle: 'italic', fontWeight: 300 }}>Restorative</span></h1>
        <p style={{ fontSize: 14, color: 'var(--ink-3)', lineHeight: 1.55, margin: 0 }}>Семь средств для глубокого восстановления повреждённых волос.</p>
        <div className="ph dark" style={mStyles.heroImg} data-label="REVERSO · 01" />
        <div style={mStyles.heroCtas}>
          <a href="#" className="btn accent" style={{ justifyContent: 'center' }}>Смотреть линейку {I.arrowLg}</a>
          <a href="#" className="btn ghost" style={{ justifyContent: 'center' }}>В каталог</a>
        </div>
        <div style={{ display: 'flex', gap: 5, marginTop: 18, justifyContent: 'center' }}>
          {[0,1,2,3].map(i => <div key={i} style={{ width: i===0?24:6, height: 2, background: i===0?'var(--ink)':'var(--line)' }} />)}
        </div>
      </section>

      {/* CATEGORIES — 4 compact tiles visible at once */}
      <section style={mStyles.catSec}>
        <div style={mStyles.secLabel}>— Каталог</div>
        <h2 style={mStyles.secTitle}>Категории</h2>
        <div style={mStyles.catTiles}>
          {CATEGORY_CARDS.slice(0,4).map(c => (
            <div key={c.title} style={mStyles.catTile}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={mStyles.catTileIdx}>{c.idx}</span>
                <span style={{ color: 'var(--ink)' }}>{I.arrow}</span>
              </div>
              <div className="ph" style={mStyles.catTileImg} data-label={c.img} />
              <h3 style={mStyles.catTileName}>{c.title}</h3>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: '14px 14px', border: '1px solid var(--line)', background: 'var(--paper)' }}>
          <button style={{ padding: '10px 0', background: 'var(--ink)', color: 'var(--cream)', border: 'none', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase' }}>По линейкам</button>
          <button style={{ padding: '10px 0', background: 'transparent', color: 'var(--ink)', border: 'none', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase' }}>По задаче</button>
        </div>
      </section>

      {/* DUAL PATH */}
      <section style={mStyles.dual}>
        <div style={mStyles.dualCard}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--accent)', marginBottom: 10 }}>— 01 · НОВИНКИ СЕЗОНА</div>
          <h3 style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.02, margin: '0 0 10px', fontWeight: 400 }}>Сразу к <span style={{ fontStyle: 'italic', fontWeight: 300 }}>продукту</span></h3>
          <p style={{ fontSize: 13, color: 'var(--ink-3)', margin: '0 0 14px', lineHeight: 1.55 }}>Три свежие коллекции сезона 2026.</p>
          <div className="ph" style={{ height: 140 }} data-label="NEW · SS26" />
        </div>
        <div style={{ ...mStyles.dualCard, borderBottom: 'none', paddingBottom: 0 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--accent)', marginBottom: 10 }}>— 02 · ИСТОРИЯ БРЕНДА</div>
          <h3 style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.02, margin: '0 0 10px', fontWeight: 400 }}>Стиль и <span style={{ fontStyle: 'italic', fontWeight: 300 }}>тренды</span></h3>
          <p style={{ fontSize: 13, color: 'var(--ink-3)', margin: '0 0 14px', lineHeight: 1.55 }}>Философия, съёмки, материалы редакции.</p>
          <div className="ph" style={{ height: 140 }} data-label="EDITORIAL" />
        </div>
      </section>

      {/* PRODUCTS */}
      <section style={mStyles.catSec}>
        <div style={mStyles.secLabel}>— Бестселлеры</div>
        <h2 style={mStyles.secTitle}>В тренде</h2>
        <div style={mStyles.prodScroll}>
          {PRODUCTS.slice(0,5).map(p => (
            <div key={p.name} style={mStyles.prodCard}>
              <div className="ph" style={{ height: 140, marginBottom: 10 }} data-label={p.img} />
              <div style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 500, marginBottom: 4 }}>{p.line}</div>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: 15, margin: '0 0 4px', fontWeight: 400, lineHeight: 1.15 }}>{p.name.replace('\n',' ')}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8, paddingTop: 8, borderTop: '1px solid var(--line-2)' }}>
                <span style={{ fontFamily: 'var(--serif)', fontSize: 15 }}>{p.price} ₽</span>
                <span style={{ width: 28, height: 28, border: '1px solid var(--ink)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{I.plus}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ACADEMY */}
      <section style={mStyles.aca}>
        <div style={{ ...mStyles.secLabel, color: 'var(--accent)' }}>— Академия</div>
        <h2 style={{ ...mStyles.secTitle, color: 'var(--cream)' }}>Ближайшие<br/><span style={{ fontStyle: 'italic', fontWeight: 300 }}>курсы</span></h2>
        {COURSES.slice(0,2).map((c, i) => (
          <div key={c.title} style={mStyles.acaCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.15em' }}>
              <span style={{ color: 'var(--accent)' }}>{c.date}</span>
              <span style={{ opacity: 0.5 }}>{String(i+1).padStart(2,'0')} / 12</span>
            </div>
            <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.1, margin: '12px 0', fontWeight: 400 }}>{c.title}</h3>
            <div style={{ fontSize: 12, opacity: 0.75 }}>{c.format} · {c.city} · {c.teacher}</div>
          </div>
        ))}
        <a href="#" className="btn accent" style={{ justifyContent: 'center', width: '100%', marginTop: 12 }}>Все курсы {I.arrowLg}</a>
      </section>

      {/* B2B */}
      <section style={mStyles.b2b}>
        <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.8, marginBottom: 14, fontWeight: 500 }}>— Для салонов</div>
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: 40, lineHeight: 0.98, fontWeight: 400, margin: '0 0 16px', letterSpacing: '-0.02em' }}>Работать<br/><span style={{ fontStyle: 'italic', fontWeight: 300 }}>вместе</span></h2>
        <p style={{ fontSize: 14, lineHeight: 1.55, opacity: 0.9, margin: '0 0 22px' }}>Прямые поставки, оптовые цены, персональный менеджер.</p>
        <a href="#" className="btn" style={{ background: 'var(--ink)', color: 'var(--cream)', borderColor: 'var(--ink)', justifyContent: 'center', width: '100%' }}>Стать партнёром {I.arrowLg}</a>
      </section>

      {/* Footer stub */}
      <section style={{ background: 'var(--ink)', color: 'var(--cream)', padding: '32px 16px 24px' }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.05, marginBottom: 18 }}>Профессионально<br/>о волосах.</div>
        <div style={{ fontSize: 12, opacity: 0.7, lineHeight: 1.7 }}>+7 (495) 123-45-67<br/>info@selectiveprofessional.ru<br/>Москва · Ленинградский 80к17</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
          {['VK','TG','YT'].map(x => <span key={x} style={{ width: 34, height: 34, border: '1px solid rgba(244,239,230,0.2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>{x}</span>)}
        </div>
        <div style={{ marginTop: 28, paddingTop: 18, borderTop: '1px solid rgba(244,239,230,0.15)', fontSize: 10, opacity: 0.5 }}>© 1985–2026 Selective Professional</div>
      </section>

      {/* Bottom sticky nav */}
      <nav style={mStyles.navBottom}>
        {[
          { i: I.menu, l: 'Меню', active: false },
          { i: I.search, l: 'Поиск', active: false },
          { i: <span style={{ fontFamily: 'var(--serif)', fontSize: 20, lineHeight: 1 }}>S</span>, l: 'Главная', active: true },
          { i: I.bag, l: 'Корзина', active: false },
          { i: I.user, l: 'Кабинет', active: false },
        ].map((x, i) => (
          <a key={i} href="#" style={{ ...mStyles.navItem, color: x.active ? 'var(--accent)' : 'var(--ink)' }}>
            {x.i}
            <span>{x.l}</span>
          </a>
        ))}
      </nav>
    </div>
  );
};

window.MobileHome = MobileHome;
