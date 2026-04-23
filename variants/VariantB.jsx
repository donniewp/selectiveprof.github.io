// variants/VariantB.jsx — Catalog-first: direct path to products
// Hero is smaller, catalog browsing is the hero element

const bStyles = {
  hero: {
    padding: '56px 0 0',
    background: 'var(--cream)',
    borderBottom: '1px solid var(--line)',
  },
  heroInner: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.6fr',
    gap: 60,
    alignItems: 'flex-end',
    paddingBottom: 56,
  },
  heroL: { paddingRight: 20 },
  heroKicker: {
    fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase',
    color: 'var(--accent)', marginBottom: 22, fontWeight: 500,
  },
  heroTitle: {
    fontFamily: 'var(--serif)', fontSize: 68, lineHeight: 1, letterSpacing: '-0.02em',
    margin: 0, fontWeight: 400,
  },
  heroSub: {
    fontSize: 15, color: 'var(--ink-3)', lineHeight: 1.55, marginTop: 22, maxWidth: 380,
  },
  // Catalog mega-hero
  catBoard: {
    background: 'var(--paper)', border: '1px solid var(--line)',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    position: 'relative',
  },
  catCol: {
    padding: '32px 30px',
    borderRight: '1px solid var(--line-2)',
    display: 'flex', flexDirection: 'column', gap: 12,
    minHeight: 430,
  },
  colHead: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
    paddingBottom: 14, borderBottom: '1px solid var(--line-2)', marginBottom: 10,
  },
  colTitle: {
    fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 400, margin: 0,
  },
  colCount: { fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-4)', letterSpacing: '0.1em' },
  colItem: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '8px 0', fontSize: 14, cursor: 'pointer',
    color: 'var(--ink-2)', transition: 'color 0.15s, padding 0.15s', textDecoration: 'none',
  },
  colItemNum: { fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-4)' },

  // Quick-intent strip
  intent: {
    padding: '70px 0',
    background: 'var(--cream)',
    borderBottom: '1px solid var(--line)',
  },
  intentGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20,
  },
  intentCard: {
    padding: '28px 24px 24px',
    background: 'var(--paper)',
    border: '1px solid var(--line)',
    display: 'flex', flexDirection: 'column', gap: 14,
    cursor: 'pointer',
    transition: 'background 0.18s, border-color 0.18s',
    minHeight: 200,
    position: 'relative',
  },
  intentNum: {
    fontFamily: 'var(--serif)', fontSize: 40, color: 'var(--accent)', lineHeight: 1,
    fontStyle: 'italic', fontWeight: 300,
  },
  intentLabel: {
    fontFamily: 'var(--serif)', fontSize: 24, lineHeight: 1.1, fontWeight: 400, margin: 0,
  },
  intentDesc: { fontSize: 13, color: 'var(--ink-4)', lineHeight: 1.5 },

  // Trending / New split
  split: {
    padding: '100px 0',
    background: 'var(--paper)',
    borderBottom: '1px solid var(--line)',
  },
  splitHead: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40,
    gap: 60,
  },
  splitTitle: {
    fontFamily: 'var(--serif)', fontSize: 56, lineHeight: 1, fontWeight: 400, letterSpacing: '-0.015em',
    margin: 0,
  },
  splitGrid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: 1, background: 'var(--line)', border: '1px solid var(--line)',
  },
  splitL: {
    background: 'var(--paper)',
    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1,
    backgroundColor: 'var(--line)',
  },
  splitR: {
    background: 'var(--ink)', color: 'var(--cream)',
    padding: '40px 32px',
    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    minHeight: 480,
  },

  // Academy compact
  aca: {
    padding: '100px 0',
    background: 'var(--cream)',
  },
  acaHead: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40,
  },
  acaGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1,
    border: '1px solid var(--line)', backgroundColor: 'var(--line)',
  },
  acaCard: {
    background: 'var(--paper)', padding: '30px 28px', minHeight: 300,
    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    cursor: 'pointer',
  },

  // B2B compact
  b2b: {
    padding: '100px 0',
    background: 'var(--ink)', color: 'var(--cream)',
  },
  b2bInner: {
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center',
  },
  b2bTitle: {
    fontFamily: 'var(--serif)', fontSize: 72, lineHeight: 1, fontWeight: 400, letterSpacing: '-0.02em',
    margin: '0 0 28px',
  },

  // About
  about: {
    padding: '110px 0',
    background: 'var(--paper)', borderTop: '1px solid var(--line)',
  },
};

const VariantB = () => {
  const [megaOpen, setMegaOpen] = React.useState(false);

  return (
    <div>
      <Header onOpenMega={() => setMegaOpen(true)} megaOpen={megaOpen} onCloseMega={() => setMegaOpen(false)} />

      {/* HERO — catalog as hero */}
      <section style={bStyles.hero}>
        <div className="container-wide">
          <div style={bStyles.heroInner}>
            <div style={bStyles.heroL}>
              <div style={bStyles.heroKicker}>— Каталог · 260 средств</div>
              <h1 style={bStyles.heroTitle}>
                Выбирайте<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>как удобно</span>
              </h1>
              <p style={bStyles.heroSub}>
                По линейкам, категориям или задаче. Все 14 линий Selective Professional — на одном экране, без переходов.
              </p>
              <div style={{ marginTop: 30, display: 'flex', gap: 12 }}>
                <a href="#" className="btn accent">В полный каталог {I.arrowLg}</a>
              </div>
            </div>

            <div style={bStyles.catBoard}>
              {/* Линейки */}
              <div style={bStyles.catCol}>
                <div style={bStyles.colHead}>
                  <h3 style={bStyles.colTitle}>Линейки</h3>
                  <span style={bStyles.colCount}>14</span>
                </div>
                {LINES.slice(0, 9).map(l => (
                  <a key={l.name} href="#" style={bStyles.colItem}
                     onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.paddingLeft = '6px'; }}
                     onMouseLeave={e => { e.currentTarget.style.color = 'var(--ink-2)'; e.currentTarget.style.paddingLeft = '0'; }}>
                    <span><strong style={{ fontWeight: 500 }}>{l.name}</strong> <span style={{ color: 'var(--ink-4)', fontSize: 12 }}>· {l.note}</span></span>
                    <span style={bStyles.colItemNum}>{String(l.count).padStart(2, '0')}</span>
                  </a>
                ))}
                <a href="#" style={{ ...bStyles.colItem, color: 'var(--accent)', fontWeight: 500, marginTop: 8 }}>
                  <span>Все линейки</span>{I.arrow}
                </a>
              </div>

              {/* Категории */}
              <div style={bStyles.catCol}>
                <div style={bStyles.colHead}>
                  <h3 style={bStyles.colTitle}>Категории</h3>
                  <span style={bStyles.colCount}>10</span>
                </div>
                {CATEGORIES_MM.slice(0, 9).map(c => (
                  <a key={c.name} href="#" style={bStyles.colItem}
                     onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.paddingLeft = '6px'; }}
                     onMouseLeave={e => { e.currentTarget.style.color = 'var(--ink-2)'; e.currentTarget.style.paddingLeft = '0'; }}>
                    <span>{c.name}</span>
                    <span style={bStyles.colItemNum}>{String(c.count).padStart(3, '0')}</span>
                  </a>
                ))}
                <a href="#" style={{ ...bStyles.colItem, color: 'var(--accent)', fontWeight: 500, marginTop: 8 }}>
                  <span>Все категории</span>{I.arrow}
                </a>
              </div>

              {/* Тип волос */}
              <div style={{ ...bStyles.catCol, borderRight: 'none' }}>
                <div style={bStyles.colHead}>
                  <h3 style={bStyles.colTitle}>Для типа волос</h3>
                  <span style={bStyles.colCount}>10</span>
                </div>
                {HAIR_TYPES.slice(0, 9).map(h => (
                  <a key={h.name} href="#" style={bStyles.colItem}
                     onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.paddingLeft = '6px'; }}
                     onMouseLeave={e => { e.currentTarget.style.color = 'var(--ink-2)'; e.currentTarget.style.paddingLeft = '0'; }}>
                    <span>{h.name}</span>
                    <span style={bStyles.colItemNum}>{String(h.count).padStart(3, '0')}</span>
                  </a>
                ))}
                <a href="#" style={{ ...bStyles.colItem, color: 'var(--accent)', fontWeight: 500, marginTop: 8 }}>
                  <span>Все задачи</span>{I.arrow}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTENT CARDS */}
      <section style={bStyles.intent}>
        <div className="container-wide">
          <div style={bStyles.intentGrid}>
            {[
              { n: '01', t: 'Где купить', d: 'Салоны-партнёры и магазины в 87 городах России', cta: 'Найти рядом' },
              { n: '02', t: 'Академия', d: 'Курсы, семинары, мастер-классы для профессионалов', cta: 'Расписание' },
              { n: '03', t: 'Опт и сотрудничество', d: 'Прямые поставки от дистрибьютора. Цены для салонов', cta: 'Стать партнёром' },
              { n: '04', t: 'Консультация', d: 'Помогаем подобрать уход под ваш тип волос', cta: 'Задать вопрос' },
            ].map(x => (
              <div key={x.n} style={bStyles.intentCard}
                   onMouseEnter={e => { e.currentTarget.style.background = 'var(--cream-2)'; e.currentTarget.style.borderColor = 'var(--ink)'; }}
                   onMouseLeave={e => { e.currentTarget.style.background = 'var(--paper)'; e.currentTarget.style.borderColor = 'var(--line)'; }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={bStyles.intentNum}>{x.n}</span>
                  <span style={{ color: 'var(--ink)' }}>{I.arrow}</span>
                </div>
                <h3 style={bStyles.intentLabel}>{x.t}</h3>
                <p style={bStyles.intentDesc}>{x.d}</p>
                <a href="#" style={{ marginTop: 'auto', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink)', borderBottom: '1px solid var(--ink)', alignSelf: 'flex-start', paddingBottom: 4, textDecoration: 'none', fontWeight: 500 }}>
                  {x.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPLIT: trending products + editorial */}
      <section style={bStyles.split}>
        <div className="container-wide">
          <div style={bStyles.splitHead}>
            <div>
              <div className="tiny" style={{ color: 'var(--accent)', marginBottom: 14 }}>— В тренде и новое</div>
              <h2 style={bStyles.splitTitle}>
                То, что выбирают<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>мастера сейчас</span>
              </h2>
            </div>
            <a href="#" className="arr">Все новинки · 24 <span className="a">{I.arrowLg}</span></a>
          </div>

          <div style={bStyles.splitGrid}>
            <div style={bStyles.splitL}>
              {PRODUCTS.slice(0, 6).map(p => (
                <div key={p.name} style={{ background: 'var(--paper)', padding: '18px 18px 22px', display: 'flex', flexDirection: 'column', gap: 6, cursor: 'pointer', position: 'relative' }}
                     onMouseEnter={e => e.currentTarget.style.background = 'var(--cream-2)'}
                     onMouseLeave={e => e.currentTarget.style.background = 'var(--paper)'}>
                  {p.badge ? <span style={{ position: 'absolute', top: 14, right: 14, background: 'var(--ink)', color: 'var(--cream)', fontSize: 10, letterSpacing: '0.1em', padding: '3px 8px', textTransform: 'uppercase' }}>{p.badge}</span> : null}
                  <div className="ph" style={{ height: 180 }} data-label={p.img} />
                  <div style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 500, marginTop: 10 }}>{p.line}</div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: 18, margin: 0, lineHeight: 1.15, fontWeight: 400 }}>{p.name.replace('\n',' ')}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6 }}>
                    <span style={{ fontFamily: 'var(--serif)', fontSize: 18 }}>{p.price} ₽</span>
                    <span style={{ fontSize: 10, color: 'var(--ink-4)', letterSpacing: '0.06em' }}>{p.vol}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={bStyles.splitR}>
              <div>
                <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.6, marginBottom: 18 }}>— Редакция · SS26</div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 44, lineHeight: 1.05, margin: '0 0 18px', fontWeight: 400, letterSpacing: '-0.01em' }}>
                  Холодный<br/>
                  <span style={{ fontStyle: 'italic', fontWeight: 300 }}>блонд 2026</span>
                </h3>
                <p style={{ fontSize: 14, opacity: 0.8, lineHeight: 1.6 }}>
                  Пять оттенков платины и семь техник осветления — в сезонной подборке от лучших колористов Selective.
                </p>
              </div>
              <div className="ph dark" style={{ height: 200, margin: '20px 0' }} data-label="EDITORIAL · SS26" />
              <a href="#" style={{ color: 'var(--cream)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10, borderBottom: '1px solid rgba(244,239,230,0.3)', paddingBottom: 6, alignSelf: 'flex-start', fontWeight: 500 }}>
                Читать материал {I.arrow}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ACADEMY */}
      <section style={bStyles.aca}>
        <div className="container-wide">
          <div style={bStyles.acaHead}>
            <div>
              <div className="tiny" style={{ color: 'var(--accent)', marginBottom: 14 }}>— Академия</div>
              <h2 style={bStyles.splitTitle}>
                Ближайшие<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>курсы и семинары</span>
              </h2>
            </div>
            <a href="#" className="arr">Все события · 12 <span className="a">{I.arrowLg}</span></a>
          </div>
          <div style={bStyles.acaGrid}>
            {COURSES.map((c, i) => (
              <div key={c.title} style={bStyles.acaCard}
                   onMouseEnter={e => e.currentTarget.style.background = 'var(--cream-2)'}
                   onMouseLeave={e => e.currentTarget.style.background = 'var(--paper)'}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.15em', color: 'var(--accent)' }}>{c.date}</span>
                    <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-4)' }}>{String(i + 1).padStart(2, '0')} / 12</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.1, margin: '18px 0', fontWeight: 400 }}>{c.title}</h3>
                  <div style={{ display: 'inline-flex', padding: '4px 10px', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', border: `1px solid ${c.level === 'Продвинутый' ? 'var(--accent)' : 'var(--line)'}`, color: c.level === 'Продвинутый' ? 'var(--accent)' : 'var(--ink-3)' }}>
                    {c.level}
                  </div>
                </div>
                <div style={{ paddingTop: 18, borderTop: '1px solid var(--line-2)', marginTop: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--ink-3)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Формат</span><span style={{ color: 'var(--ink)' }}>{c.format} · {c.city}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Преподаватель</span><span style={{ color: 'var(--ink)' }}>{c.teacher}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B dark */}
      <section style={bStyles.b2b}>
        <div className="container-wide">
          <div style={bStyles.b2bInner}>
            <div>
              <div className="tiny" style={{ color: 'var(--accent)', marginBottom: 14 }}>— Сотрудничество и опт</div>
              <h2 style={bStyles.b2bTitle}>
                Стать<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>партнёром</span>
              </h2>
              <p style={{ fontSize: 17, opacity: 0.8, lineHeight: 1.6, maxWidth: 480 }}>
                Официальный дистрибьютор Selective Professional в России. Прямые поставки, цены для салонов, обучение и маркетинговая поддержка.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, marginTop: 40 }}>
                {[
                  { n: '—30%', l: 'От розничных цен' },
                  { n: '48ч', l: 'Отгрузка по РФ' },
                  { n: '3 400', l: 'Салонов-партнёров' },
                  { n: '24/7', l: 'Поддержка менеджера' },
                ].map(x => (
                  <div key={x.l} style={{ paddingTop: 18, borderTop: '1px solid rgba(244,239,230,0.2)' }}>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: 40, lineHeight: 1, color: 'var(--accent)', marginBottom: 6 }}>{x.n}</div>
                    <div style={{ fontSize: 12, opacity: 0.7, letterSpacing: '0.04em' }}>{x.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ background: 'rgba(244,239,230,0.06)', border: '1px solid rgba(244,239,230,0.15)', padding: 44 }}>
                <div style={{ fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', opacity: 0.6, marginBottom: 10 }}>Заявка</div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 28, margin: '0 0 28px', fontWeight: 400 }}>Оставьте контакт</h3>
                <form style={{ display: 'grid', gap: 12 }} onSubmit={e => e.preventDefault()}>
                  {['Имя', 'Телефон', 'Салон / Компания', 'Город'].map(p => (
                    <input key={p} placeholder={p} style={{
                      padding: '16px 18px', background: 'transparent', border: '1px solid rgba(244,239,230,0.3)',
                      color: 'var(--cream)', fontFamily: 'var(--sans)', fontSize: 14, outline: 'none', borderRadius: 0,
                    }} />
                  ))}
                  <button type="submit" className="btn accent" style={{ justifyContent: 'center', padding: 18, marginTop: 8 }}>
                    Отправить заявку {I.arrowLg}
                  </button>
                  <div style={{ fontSize: 11, opacity: 0.5, lineHeight: 1.5, marginTop: 6 }}>
                    Нажимая на кнопку, вы соглашаетесь с политикой обработки персональных данных
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT short */}
      <section style={bStyles.about}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 80, alignItems: 'center' }}>
            <div className="ph" style={{ height: 360 }} data-label="CESENA · MANUFACTURE" />
            <div>
              <div className="tiny" style={{ color: 'var(--accent)', marginBottom: 14 }}>— О бренде</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: 56, lineHeight: 1, fontWeight: 400, letterSpacing: '-0.015em', margin: '0 0 28px' }}>
                Италия,<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>с 1985 года</span>
              </h2>
              <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--ink-2)', maxWidth: 620, margin: '0 0 28px' }}>
                Selective Professional — семейная лаборатория из Чезены. 40 лет мы разрабатываем формулы для колористов и мастеров, которые работают с волосами профессионально.
              </p>
              <a href="#" className="btn">Подробнее о бренде {I.arrowLg}</a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

window.VariantB = VariantB;
