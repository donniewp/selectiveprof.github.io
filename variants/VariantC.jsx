// variants/VariantC.jsx — Brand-first, story-driven
// Full-bleed cinematic hero, brand narrative, then products

const cStyles = {
  hero: {
    position: 'relative',
    height: 780,
    background: 'var(--ink)',
    color: 'var(--cream)',
    overflow: 'hidden',
    borderBottom: '1px solid var(--ink)',
  },
  heroImg: { position: 'absolute', inset: 0 },
  heroOverlay: {
    position: 'absolute', inset: 0,
    background: 'linear-gradient(180deg, rgba(20,18,16,0.15) 0%, rgba(20,18,16,0.5) 70%, rgba(20,18,16,0.85) 100%)',
  },
  heroContent: {
    position: 'absolute', inset: 0,
    display: 'grid', gridTemplateRows: 'auto 1fr auto',
    padding: '56px 0 48px',
  },
  heroTop: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  },
  heroKicker: {
    fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase',
    opacity: 0.85, fontWeight: 500,
  },
  heroPlay: {
    display: 'inline-flex', alignItems: 'center', gap: 14, color: 'var(--cream)',
    background: 'transparent', border: '1px solid rgba(244,239,230,0.3)', padding: '10px 16px 10px 12px',
    cursor: 'pointer', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 500,
  },
  heroPlayDot: {
    width: 30, height: 30, borderRadius: '50%', background: 'var(--accent)',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  },
  heroCenter: {
    alignSelf: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
  },
  heroTitle: {
    fontFamily: 'var(--serif)', fontSize: 140, lineHeight: 0.95, letterSpacing: '-0.03em',
    margin: 0, fontWeight: 400, maxWidth: 1100,
  },
  heroSub: {
    fontSize: 16, letterSpacing: '0.04em', lineHeight: 1.55, opacity: 0.85, maxWidth: 520,
    marginTop: 32, textAlign: 'center',
  },
  heroBottom: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
  },
  heroNav: { display: 'flex', gap: 4 },
  heroScroll: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
    fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.7,
  },

  // Manifesto
  manifesto: {
    padding: '130px 0',
    background: 'var(--cream)',
    borderBottom: '1px solid var(--line)',
  },
  manifestoInner: {
    display: 'grid', gridTemplateColumns: '2fr 3fr', gap: 80, alignItems: 'flex-start',
  },
  manifestoSide: {
    position: 'sticky', top: 180,
  },
  manifestoText: {
    fontFamily: 'var(--serif)', fontSize: 48, lineHeight: 1.18, letterSpacing: '-0.01em',
    fontWeight: 400, margin: 0, color: 'var(--ink)',
  },
  manifestoTextSub: {
    fontSize: 15, lineHeight: 1.6, color: 'var(--ink-3)', marginTop: 40, maxWidth: 460,
  },

  // Ticker / lines
  ticker: {
    padding: '40px 0', borderBottom: '1px solid var(--line)', background: 'var(--paper)',
    overflow: 'hidden',
  },
  tickerTrack: {
    display: 'flex', gap: 60, animation: 'ticker 55s linear infinite', whiteSpace: 'nowrap',
  },
  tickerItem: {
    fontFamily: 'var(--serif)', fontSize: 48, fontStyle: 'italic', fontWeight: 300,
    letterSpacing: '-0.01em', color: 'var(--ink-2)',
    display: 'inline-flex', alignItems: 'center', gap: 60,
  },
  tickerSep: {
    width: 8, height: 8, background: 'var(--accent)', borderRadius: '50%',
  },

  // Category + intent combined
  strip: {
    padding: '110px 0', background: 'var(--cream)', borderBottom: '1px solid var(--line)',
  },
  stripHead: {
    marginBottom: 60, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
  },
  stripTitle: {
    fontFamily: 'var(--serif)', fontSize: 64, lineHeight: 1, fontWeight: 400, letterSpacing: '-0.02em', margin: 0,
  },
  stripGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1,
    backgroundColor: 'var(--line)', border: '1px solid var(--line)',
  },
  stripCard: {
    background: 'var(--paper)', padding: 0, cursor: 'pointer',
    display: 'flex', flexDirection: 'column',
    minHeight: 460, position: 'relative',
    overflow: 'hidden',
  },
  stripImg: { height: 280, width: '100%' },
  stripBody: { padding: '28px 32px 32px', flex: 1, display: 'flex', flexDirection: 'column', gap: 12 },

  // Products minimal
  prod: {
    padding: '110px 0', background: 'var(--paper)', borderBottom: '1px solid var(--line)',
  },
  prodGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 40,
  },

  // Academy dark
  aca: {
    padding: '110px 0', background: 'var(--ink)', color: 'var(--cream)',
  },

  // B2B mini
  b2b: {
    padding: '100px 0', background: 'var(--accent)', color: 'var(--cream)',
  },
};

const VariantC = () => {
  const [megaOpen, setMegaOpen] = React.useState(false);
  const [heroIdx, setHeroIdx] = React.useState(0);

  React.useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % HERO_BANNERS.length), 7000);
    return () => clearInterval(t);
  }, []);

  const h = HERO_BANNERS[heroIdx];

  return (
    <div>
      <Header onOpenMega={() => setMegaOpen(true)} megaOpen={megaOpen} onCloseMega={() => setMegaOpen(false)} />

      {/* FULL-BLEED CINEMATIC HERO */}
      <section style={cStyles.hero}>
        <div className="ph dark" style={cStyles.heroImg} data-label={h.img} />
        <div style={cStyles.heroOverlay} />
        <div style={cStyles.heroContent}>
          <div className="container-wide" style={cStyles.heroTop}>
            <div style={cStyles.heroKicker}>— {h.kicker}</div>
            <button style={cStyles.heroPlay}>
              <span style={cStyles.heroPlayDot}>{I.play}</span>
              <span>Смотреть фильм</span>
            </button>
          </div>
          <div className="container-wide" style={cStyles.heroCenter}>
            <h1 style={cStyles.heroTitle} key={heroIdx} className="fade-up">
              {h.title1} <span style={{ fontStyle: 'italic', fontWeight: 300 }}>{h.italic}</span>
            </h1>
            <p style={cStyles.heroSub} key={'s'+heroIdx}>{h.sub}</p>
            <div style={{ display: 'flex', gap: 14, marginTop: 40 }}>
              <a href="#" className="btn" style={{ background: 'var(--cream)', color: 'var(--ink)', borderColor: 'var(--cream)' }}>Смотреть коллекцию {I.arrowLg}</a>
              <a href="#" className="btn" style={{ background: 'transparent', color: 'var(--cream)', borderColor: 'rgba(244,239,230,0.5)' }}>В каталог</a>
            </div>
          </div>
          <div className="container-wide" style={cStyles.heroBottom}>
            <div style={cStyles.heroNav}>
              {HERO_BANNERS.map((_, i) => (
                <button key={i} onClick={() => setHeroIdx(i)} style={{
                  background: 'transparent', border: 'none', padding: '8px 0', marginRight: 8, cursor: 'pointer',
                }}>
                  <div style={{
                    width: i === heroIdx ? 40 : 16, height: 1,
                    background: i === heroIdx ? 'var(--cream)' : 'rgba(244,239,230,0.3)',
                    transition: 'width 0.3s',
                  }} />
                </button>
              ))}
            </div>
            <div style={cStyles.heroScroll}>
              <span>Скролл</span>
              <svg width="10" height="28" viewBox="0 0 10 28" fill="none" stroke="currentColor" strokeWidth="1"><path d="M5 0v27M1 22l4 5 4-5"/></svg>
            </div>
          </div>
        </div>
      </section>

      {/* LINES TICKER */}
      <div style={cStyles.ticker}>
        <div style={cStyles.tickerTrack}>
          {[...LINES, ...LINES].map((l, i) => (
            <span key={i} style={cStyles.tickerItem}>
              {l.name}
              <span style={cStyles.tickerSep} />
            </span>
          ))}
        </div>
      </div>

      {/* MANIFESTO */}
      <section style={cStyles.manifesto}>
        <div className="container-wide">
          <div style={cStyles.manifestoInner}>
            <div style={cStyles.manifestoSide}>
              <div className="tiny" style={{ color: 'var(--accent)', marginBottom: 18 }}>— Философия</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: 68, lineHeight: 0.98, fontWeight: 400, letterSpacing: '-0.02em', margin: '0 0 32px' }}>
                Сорок лет<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>точности</span>
              </h2>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--ink-3)', maxWidth: 380 }}>
                Одна фабрика в Чезене. Одна лаборатория. Одна команда химиков, колористов и мастеров — которые делают то, что работает на волосах.
              </p>
              <a href="#" className="arr" style={{ marginTop: 28 }}>
                Читать историю бренда <span className="a">{I.arrowLg}</span>
              </a>
            </div>
            <div>
              <p style={cStyles.manifestoText}>
                Мы не производим косметику для всех. Мы делаем средства для мастеров, которые каждый день стоят за креслом и не могут позволить себе ошибку.
              </p>
              <p style={{ ...cStyles.manifestoText, marginTop: 40, color: 'var(--ink-3)' }}>
                Формулы разрабатываются вместе с колористами — и проверяются сначала в салоне, а потом на полке.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30, marginTop: 60, paddingTop: 40, borderTop: '1px solid var(--line)' }}>
                {[
                  { n: '1985', l: 'Год основания' },
                  { n: '14', l: 'Профессиональных линеек' },
                  { n: '52', l: 'Страны присутствия' },
                ].map(x => (
                  <div key={x.l}>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: 56, lineHeight: 1, fontStyle: 'italic', fontWeight: 300, color: 'var(--accent)' }}>{x.n}</div>
                    <div style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-4)', marginTop: 10 }}>{x.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE STORY CARDS — lines/categories/tasks as editorial */}
      <section style={cStyles.strip}>
        <div className="container-wide">
          <div style={cStyles.stripHead}>
            <div>
              <div className="tiny" style={{ color: 'var(--accent)', marginBottom: 14 }}>— Как подобрать</div>
              <h2 style={cStyles.stripTitle}>
                Три пути<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>к продукту</span>
              </h2>
            </div>
            <a href="#" className="arr">Весь каталог · 260 <span className="a">{I.arrowLg}</span></a>
          </div>
          <div style={cStyles.stripGrid}>
            {[
              { kicker: '01 · По линейке', title: 'Линейки', italic: 'философии', desc: 'Четырнадцать коллекций — каждая со своим характером. От деликатного OnCare до плексирующего Powerplex.', img: 'LINES · COMPOSITION', items: ['Reverso Restorative','Colorevo','Powerplex','OnCare','ThePigments','Hemp Sublime'] },
              { kicker: '02 · По категории', title: 'Категории', italic: 'продуктов', desc: 'Если вы знаете, что ищете — шампунь, маску, краску, стайлинг. Быстрый выбор по типу средства.', img: 'CATEGORY · GRID', items: ['Шампуни','Маски','Кондиционеры','Сыворотки','Стайлинг','Окрашивание'] },
              { kicker: '03 · По задаче', title: 'Задачи', italic: 'и тип волос', desc: 'Начните с проблемы. Мы подберём линейку и средства под ваш тип и состояние волос.', img: 'TYPE · DIAGNOSTIC', items: ['Окрашенные','Повреждённые','Сухие','Жирные у корней','Тонкие','Выпадение'] },
            ].map((s, i) => (
              <div key={i} style={cStyles.stripCard}
                   onMouseEnter={e => e.currentTarget.style.background = 'var(--cream-2)'}
                   onMouseLeave={e => e.currentTarget.style.background = 'var(--paper)'}>
                <div className="ph" style={cStyles.stripImg} data-label={s.img} />
                <div style={cStyles.stripBody}>
                  <div className="tiny" style={{ color: 'var(--accent)' }}>{s.kicker}</div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: 36, lineHeight: 1, margin: 0, fontWeight: 400, letterSpacing: '-0.01em' }}>
                    {s.title} <span style={{ fontStyle: 'italic', fontWeight: 300 }}>{s.italic}</span>
                  </h3>
                  <p style={{ fontSize: 14, color: 'var(--ink-3)', lineHeight: 1.55, margin: '4px 0 14px' }}>{s.desc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto', marginBottom: 18 }}>
                    {s.items.map(it => (
                      <span key={it} style={{ fontSize: 11, padding: '5px 10px', border: '1px solid var(--line)', color: 'var(--ink-3)', letterSpacing: '0.02em' }}>{it}</span>
                    ))}
                  </div>
                  <a href="#" className="arr">Смотреть <span className="a">{I.arrowLg}</span></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS minimal */}
      <section style={cStyles.prod}>
        <div className="container-wide">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56 }}>
            <div>
              <div className="tiny" style={{ color: 'var(--accent)', marginBottom: 14 }}>— Выбор редакции</div>
              <h2 style={cStyles.stripTitle}>
                Восемь<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>средств сезона</span>
              </h2>
            </div>
            <a href="#" className="arr">Все бестселлеры <span className="a">{I.arrowLg}</span></a>
          </div>
          <div style={cStyles.prodGrid}>
            {PRODUCTS.map(p => (
              <div key={p.name} style={{ cursor: 'pointer' }}>
                <div className="ph" style={{ height: 340, marginBottom: 18 }} data-label={p.img} />
                <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 500, marginBottom: 8 }}>{p.line}</div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.15, margin: '0 0 6px', fontWeight: 400 }}>{p.name.replace('\n',' ')}</h3>
                <p style={{ fontSize: 12, color: 'var(--ink-4)', lineHeight: 1.5, margin: '0 0 14px' }}>{p.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: 14, borderTop: '1px solid var(--line)' }}>
                  <span style={{ fontFamily: 'var(--serif)', fontSize: 20 }}>{p.price} ₽</span>
                  <span style={{ fontSize: 11, color: 'var(--ink-4)' }}>{p.vol}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMY dark */}
      <section style={cStyles.aca}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 80, alignItems: 'flex-end', marginBottom: 60 }}>
            <div className="ph dark" style={{ height: 320 }} data-label="ACADEMY · MILAN STUDIO" />
            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 18 }}>— Академия Selective</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: 80, lineHeight: 0.98, fontWeight: 400, letterSpacing: '-0.02em', margin: 0 }}>
                Учимся<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>у лучших</span>
              </h2>
              <p style={{ fontSize: 17, opacity: 0.8, lineHeight: 1.6, maxWidth: 480, marginTop: 28 }}>
                Курсы, семинары и мастер-классы от колористов Selective и приглашённых мастеров из Милана, Парижа и Москвы.
              </p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'rgba(244,239,230,0.15)', border: '1px solid rgba(244,239,230,0.15)' }}>
            {COURSES.map((c, i) => (
              <div key={c.title} style={{ background: 'var(--ink)', padding: '36px 32px', minHeight: 320, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer' }}
                   onMouseEnter={e => e.currentTarget.style.background = '#1f1c18'}
                   onMouseLeave={e => e.currentTarget.style.background = 'var(--ink)'}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.15em', opacity: 0.7 }}>{c.date}</span>
                    <span style={{ fontFamily: 'var(--mono)', fontSize: 10, opacity: 0.4 }}>{String(i+1).padStart(2,'0')} / 12</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: 32, lineHeight: 1.08, margin: '20px 0 14px', fontWeight: 400 }}>{c.title}</h3>
                  <div style={{ display: 'inline-flex', padding: '4px 10px', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', border: `1px solid ${c.level === 'Продвинутый' ? 'var(--accent)' : 'rgba(244,239,230,0.3)'}`, color: c.level === 'Продвинутый' ? 'var(--accent)' : 'var(--cream)' }}>{c.level}</div>
                </div>
                <div style={{ paddingTop: 20, borderTop: '1px solid rgba(244,239,230,0.15)', fontSize: 13, opacity: 0.8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span>Формат</span><span>{c.format} · {c.city}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Преподаватель</span><span>{c.teacher}</span></div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 48, display: 'flex', justifyContent: 'center' }}>
            <a href="#" className="btn" style={{ background: 'var(--cream)', color: 'var(--ink)', borderColor: 'var(--cream)' }}>
              Все курсы и семинары {I.arrowLg}
            </a>
          </div>
        </div>
      </section>

      {/* B2B on accent */}
      <section style={cStyles.b2b}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 80, alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.7, marginBottom: 18 }}>— Для салонов и мастеров</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: 88, lineHeight: 0.98, fontWeight: 400, letterSpacing: '-0.02em', margin: '0 0 32px' }}>
                Работать<br/>
                <span style={{ fontStyle: 'italic', fontWeight: 300 }}>вместе</span>
              </h2>
              <p style={{ fontSize: 18, lineHeight: 1.6, maxWidth: 520, opacity: 0.9 }}>
                Прямые поставки от дистрибьютора. Оптовые цены, персональный менеджер, обучение — для салонов и частных мастеров.
              </p>
              <div style={{ display: 'flex', gap: 14, marginTop: 40 }}>
                <a href="#" className="btn" style={{ background: 'var(--ink)', color: 'var(--cream)', borderColor: 'var(--ink)' }}>
                  Стать партнёром {I.arrowLg}
                </a>
                <a href="#" className="btn" style={{ background: 'transparent', color: 'var(--cream)', borderColor: 'var(--cream)' }}>
                  Прайс-лист
                </a>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'rgba(20,18,16,0.2)' }}>
              {[
                { n: '—30%', l: 'Оптовые цены' },
                { n: '48ч', l: 'Отгрузка по РФ' },
                { n: '3 400', l: 'Салонов-партнёров' },
                { n: '24/7', l: 'Поддержка' },
              ].map(x => (
                <div key={x.l} style={{ background: 'var(--accent)', padding: '40px 32px', borderRight: 'none' }}>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 72, fontStyle: 'italic', fontWeight: 300, lineHeight: 1, marginBottom: 14 }}>{x.n}</div>
                  <div style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.85 }}>{x.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

window.VariantC = VariantC;
