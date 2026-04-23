// shared/Chrome.jsx — Header, Footer, MegaMenu, shared primitives
// Uses global-unique style object names to avoid collisions.

const chromeStyles = {
  topbar: {
    background: 'var(--ink)',
    color: 'var(--cream)',
    fontSize: 12,
    letterSpacing: '0.04em',
    padding: '10px 0',
  },
  topbarInner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tickerWrap: {
    overflow: 'hidden',
    flex: '0 1 auto',
    maxWidth: 500,
  },
  tickerTrack: {
    display: 'inline-flex',
    gap: 40,
    animation: 'ticker 40s linear infinite',
    whiteSpace: 'nowrap',
  },
  headerMain: {
    borderBottom: '1px solid var(--line)',
    background: 'var(--cream)',
    position: 'sticky',
    top: 0,
    zIndex: 40,
  },
  headerRow: {
    display: 'grid',
    gridTemplateColumns: '1fr auto 1fr',
    alignItems: 'center',
    padding: '22px 0 20px',
  },
  logo: {
    fontFamily: 'var(--serif)',
    fontSize: 28,
    fontWeight: 400,
    letterSpacing: '0.02em',
    textDecoration: 'none',
    color: 'var(--ink)',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'center',
  },
  logoMark: {
    width: 10, height: 10, background: 'var(--accent)', borderRadius: '50%',
  },
  headerLeft: {
    display: 'flex', gap: 28, alignItems: 'center', fontSize: 13, letterSpacing: '0.04em',
  },
  headerRight: {
    display: 'flex', gap: 18, alignItems: 'center', justifyContent: 'flex-end',
  },
  iconBtn: {
    width: 38, height: 38, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--ink)',
    borderRadius: 0,
    position: 'relative',
  },
  iconBtnBadge: {
    position: 'absolute', top: 4, right: 4, background: 'var(--accent)', color: 'white',
    fontSize: 9, fontWeight: 600, borderRadius: '50%', width: 14, height: 14,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  navRow: {
    borderTop: '1px solid var(--line-2)',
    padding: '14px 0',
    display: 'flex', justifyContent: 'center', gap: 40,
  },
  navLink: {
    fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500,
    color: 'var(--ink)', textDecoration: 'none', cursor: 'pointer',
    position: 'relative', padding: '4px 0',
  },
  navLinkCta: {
    color: 'var(--accent)',
  },
};

const TopBar = ({ minimal = false }) => (
  <div style={chromeStyles.topbar}>
    <div className="container" style={chromeStyles.topbarInner}>
      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        <span style={{ opacity: 0.7 }}>Бесплатная доставка от 5 000 ₽</span>
        <span style={{ opacity: 0.3 }}>·</span>
        <span style={{ opacity: 0.7 }}>Оптовые цены для салонов</span>
      </div>
      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        <span style={{ opacity: 0.7 }}>Москва</span>
        <span style={{ opacity: 0.3 }}>·</span>
        <span style={{ opacity: 0.7 }}>RU / EN</span>
      </div>
    </div>
  </div>
);

const Logo = () => (
  <a href="#" style={chromeStyles.logo}>
    <span style={chromeStyles.logoMark} />
    <span>Selective</span>
    <span style={{ fontStyle: 'italic', fontWeight: 300, opacity: 0.7 }}>Professional</span>
  </a>
);

const IconBtn = ({ children, badge, title }) => (
  <button style={chromeStyles.iconBtn} title={title} aria-label={title}>
    {children}
    {badge ? <span style={chromeStyles.iconBtnBadge}>{badge}</span> : null}
  </button>
);

// Stroke icons (24×24)
const I = {
  search: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>,
  user: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></svg>,
  bag: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>,
  phone: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M4 5c0 8 7 15 15 15l2-3-4-2-2 2c-3-1-5-3-6-6l2-2-2-4z"/></svg>,
  arrow: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  arrowLg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  chevron: <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 9l6 6 6-6"/></svg>,
  plus: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 5v14M5 12h14"/></svg>,
  menu: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M4 7h16M4 12h16M4 17h16"/></svg>,
  close: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M6 6l12 12M18 6L6 18"/></svg>,
  play: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>,
};

const NAV_ITEMS = [
  { label: 'Где купить' },
  { label: 'Каталог', hasMenu: true },
  { label: 'Академия' },
  { label: 'О бренде' },
  { label: 'Новости' },
  { label: 'Контакты' },
  { label: 'Обратная связь', cta: true },
];

// MegaMenu — three parallel columns (as requested):
// Линейки · Категории · Тип волос / задача
const megaStyles = {
  panel: {
    position: 'absolute',
    top: '100%', left: 0, right: 0,
    background: 'var(--paper)',
    borderTop: '1px solid var(--line)',
    borderBottom: '1px solid var(--line)',
    padding: '48px 0 56px',
    zIndex: 50,
    boxShadow: '0 30px 60px -20px rgba(0,0,0,0.15)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr 320px',
    gap: 60,
  },
  colHead: {
    fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase',
    color: 'var(--ink-4)', marginBottom: 20, fontWeight: 500,
    paddingBottom: 10, borderBottom: '1px solid var(--line-2)',
  },
  colList: {
    display: 'flex', flexDirection: 'column', gap: 2,
  },
  colItem: {
    fontSize: 14, color: 'var(--ink-2)', textDecoration: 'none',
    padding: '7px 0', cursor: 'pointer',
    display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
    borderBottom: '1px solid transparent',
    transition: 'color 0.15s, padding 0.18s',
    letterSpacing: '0.01em',
  },
  colSerif: {
    fontSize: 18, fontFamily: 'var(--serif)', fontWeight: 400,
  },
  count: {
    fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-4)',
  },
  featured: {
    background: 'var(--ink)', color: 'var(--cream)', padding: 28,
    display: 'flex', flexDirection: 'column', gap: 14, minHeight: 300,
    justifyContent: 'space-between',
  },
};

const LINES = [
  { name: 'OnCare', note: 'Ежедневный уход', count: 12 },
  { name: 'Artistic Flair', note: 'Стайлинг', count: 9 },
  { name: 'Reverso', note: 'Восстановление', count: 7 },
  { name: 'Colorevo', note: 'Окрашивание', count: 24 },
  { name: 'ThePigments', note: 'Пигменты', count: 18 },
  { name: 'Decolorvit', note: 'Осветление', count: 6 },
  { name: 'Hemp Sublime', note: 'Увлажнение', count: 8 },
  { name: 'Risana', note: 'Терапия', count: 5 },
  { name: 'Powerplex', note: 'Защита', count: 4 },
  { name: 'Oligomineral', note: 'Минералы', count: 6 },
  { name: 'No Yellow', note: 'Нейтрализация', count: 5 },
];

const CATEGORIES_MM = [
  { name: 'Шампуни', count: 42 },
  { name: 'Кондиционеры и бальзамы', count: 36 },
  { name: 'Маски', count: 28 },
  { name: 'Лосьоны, флюиды, сыворотки', count: 24 },
  { name: 'Несмываемые спреи', count: 16 },
  { name: 'Краски для волос', count: 58 },
  { name: 'Окислители', count: 9 },
  { name: 'Осветлители', count: 11 },
  { name: 'Наборы и комплекты', count: 14 },
  { name: 'Инструменты', count: 7 },
];

const HAIR_TYPES = [
  { name: 'Окрашенные волосы', count: 34 },
  { name: 'Поврежденные', count: 28 },
  { name: 'Сухие и ломкие', count: 22 },
  { name: 'Жирные у корней', count: 14 },
  { name: 'Тонкие волосы', count: 18 },
  { name: 'Секущиеся кончики', count: 16 },
  { name: 'Склонные к выпадению', count: 11 },
  { name: 'Вьющиеся и кудрявые', count: 19 },
  { name: 'Седые волосы', count: 8 },
  { name: 'Чувствительная кожа головы', count: 7 },
];

const MegaMenu = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div style={megaStyles.panel} onMouseLeave={onClose}>
      <div className="container-wide">
        <div style={megaStyles.grid}>
          <div>
            <div style={megaStyles.colHead}>Линейки · 14</div>
            <div style={megaStyles.colList}>
              {LINES.slice(0, 10).map(l => (
                <a key={l.name} href="#" style={megaStyles.colItem}
                   onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.paddingLeft = '6px'; }}
                   onMouseLeave={e => { e.currentTarget.style.color = 'var(--ink-2)'; e.currentTarget.style.paddingLeft = '0'; }}>
                  <span>
                    <span style={megaStyles.colSerif}>{l.name}</span>
                    <span style={{ fontSize: 12, color: 'var(--ink-4)', marginLeft: 10 }}>· {l.note}</span>
                  </span>
                  <span style={megaStyles.count}>{String(l.count).padStart(2, '0')}</span>
                </a>
              ))}
              <a href="#" style={{ ...megaStyles.colItem, color: 'var(--accent)', marginTop: 10, fontWeight: 500 }}>
                <span>Все линейки</span>
                <span>{I.arrow}</span>
              </a>
            </div>
          </div>

          <div>
            <div style={megaStyles.colHead}>Категории · 10</div>
            <div style={megaStyles.colList}>
              {CATEGORIES_MM.map(c => (
                <a key={c.name} href="#" style={megaStyles.colItem}
                   onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.paddingLeft = '6px'; }}
                   onMouseLeave={e => { e.currentTarget.style.color = 'var(--ink-2)'; e.currentTarget.style.paddingLeft = '0'; }}>
                  <span>{c.name}</span>
                  <span style={megaStyles.count}>{String(c.count).padStart(3, '0')}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <div style={megaStyles.colHead}>Тип волос / задача</div>
            <div style={megaStyles.colList}>
              {HAIR_TYPES.map(h => (
                <a key={h.name} href="#" style={megaStyles.colItem}
                   onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.paddingLeft = '6px'; }}
                   onMouseLeave={e => { e.currentTarget.style.color = 'var(--ink-2)'; e.currentTarget.style.paddingLeft = '0'; }}>
                  <span>{h.name}</span>
                  <span style={megaStyles.count}>{String(h.count).padStart(3, '0')}</span>
                </a>
              ))}
            </div>
          </div>

          <div style={megaStyles.featured}>
            <div>
              <div style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.6, marginBottom: 12 }}>Новая линейка</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 32, lineHeight: 1.05, letterSpacing: '-0.01em' }}>
                Reverso<br/>Restorative
              </div>
              <div style={{ fontSize: 13, opacity: 0.75, marginTop: 14, lineHeight: 1.5 }}>
                Семь средств для глубокого восстановления. Плексирующий комплекс с кератином.
              </div>
            </div>
            <div className="ph dark" style={{ height: 110, width: '100%' }} data-label="LAUNCH · REVERSO" />
            <a href="#" style={{ color: 'var(--cream)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8, borderBottom: '1px solid rgba(244,239,230,0.3)', paddingBottom: 6, alignSelf: 'flex-start' }}>
              Смотреть линейку {I.arrow}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const Header = ({ onOpenMega, megaOpen, onCloseMega }) => (
  <div style={chromeStyles.headerMain} className="chrome">
    <TopBar />
    <div style={{ borderBottom: '1px solid var(--line-2)' }}>
      <div className="container">
        <div style={chromeStyles.headerRow}>
          <div style={chromeStyles.headerLeft}>
            <a href="tel:+74951234567" style={{ color: 'var(--ink)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
              {I.phone} +7 (495) 123-45-67
            </a>
            <span style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-4)' }}>
              для консультаций и опта
            </span>
          </div>
          <Logo />
          <div style={chromeStyles.headerRight}>
            <IconBtn title="Поиск">{I.search}</IconBtn>
            <IconBtn title="Личный кабинет">{I.user}</IconBtn>
            <IconBtn title="Корзина" badge={2}>{I.bag}</IconBtn>
          </div>
        </div>
      </div>
    </div>
    <div style={{ position: 'relative' }}>
      <div className="container">
        <nav style={chromeStyles.navRow}>
          {NAV_ITEMS.map(it => (
            <a key={it.label} href="#"
               onMouseEnter={() => it.hasMenu && onOpenMega?.()}
               style={{
                 ...chromeStyles.navLink,
                 ...(it.cta ? chromeStyles.navLinkCta : {}),
                 display: 'inline-flex', alignItems: 'center', gap: 6,
               }}>
              {it.label}
              {it.hasMenu ? <span style={{ opacity: 0.5 }}>{I.chevron}</span> : null}
            </a>
          ))}
        </nav>
      </div>
      <MegaMenu open={megaOpen} onClose={onCloseMega} />
    </div>
  </div>
);

// Footer
const footerStyles = {
  root: {
    background: 'var(--ink)', color: 'var(--cream)', marginTop: 0,
    padding: '72px 0 40px',
  },
  grid: {
    display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr 1.2fr', gap: 40,
  },
  colHead: {
    fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
    marginBottom: 22, opacity: 0.6, fontWeight: 500,
  },
  link: {
    color: 'var(--cream)', textDecoration: 'none', fontSize: 14,
    display: 'block', padding: '6px 0', opacity: 0.85, transition: 'opacity 0.15s',
  },
  big: {
    fontFamily: 'var(--serif)', fontSize: 38, lineHeight: 1.1,
    letterSpacing: '-0.01em', marginBottom: 18,
  },
  bottom: {
    marginTop: 60, paddingTop: 28, borderTop: '1px solid rgba(244,239,230,0.15)',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    fontSize: 12, opacity: 0.6, letterSpacing: '0.04em',
  },
};

const Footer = () => (
  <footer style={footerStyles.root}>
    <div className="container">
      <div style={footerStyles.grid}>
        <div>
          <div style={footerStyles.big}>Професси­онально<br/>о волосах.</div>
          <div style={{ opacity: 0.7, fontSize: 13, lineHeight: 1.6, maxWidth: 280 }}>
            Selective Professional — итальянская косметика для волос с 1985 года. Официальный дистрибьютор в России.
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
            <a href="#" style={{ width: 38, height: 38, border: '1px solid rgba(244,239,230,0.2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cream)', textDecoration: 'none', fontSize: 12, letterSpacing: '0.06em' }}>VK</a>
            <a href="#" style={{ width: 38, height: 38, border: '1px solid rgba(244,239,230,0.2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cream)', textDecoration: 'none', fontSize: 12, letterSpacing: '0.06em' }}>TG</a>
            <a href="#" style={{ width: 38, height: 38, border: '1px solid rgba(244,239,230,0.2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cream)', textDecoration: 'none', fontSize: 12, letterSpacing: '0.06em' }}>YT</a>
          </div>
        </div>
        <div>
          <div style={footerStyles.colHead}>Каталог</div>
          {['Окрашивание','Уход','Стайлинг','Завивка','Для мужчин','Наборы'].map(x=>(
            <a key={x} href="#" style={footerStyles.link}>{x}</a>
          ))}
        </div>
        <div>
          <div style={footerStyles.colHead}>Академия</div>
          {['Все курсы','Онлайн-семинары','Расписание','Сертификация','Мастера-амбассадоры'].map(x=>(
            <a key={x} href="#" style={footerStyles.link}>{x}</a>
          ))}
        </div>
        <div>
          <div style={footerStyles.colHead}>Профессионалам</div>
          {['Стать партнёром','Оптовые закупки','Для салонов','Дилерская программа','Документы'].map(x=>(
            <a key={x} href="#" style={footerStyles.link}>{x}</a>
          ))}
        </div>
        <div>
          <div style={footerStyles.colHead}>Контакты</div>
          <div style={{ fontSize: 14, lineHeight: 1.7, opacity: 0.85 }}>
            +7 (495) 123-45-67<br/>
            info@selectiveprofessional.ru<br/><br/>
            Москва, Ленинградский пр-т 80к17<br/>
            Пн–Пт · 9:00–19:00
          </div>
        </div>
      </div>
      <div style={footerStyles.bottom}>
        <div>© 1985–2026 Selective Professional</div>
        <div style={{ display: 'flex', gap: 28 }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Политика конфиденциальности</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Пользовательское соглашение</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Реквизиты</a>
        </div>
      </div>
    </div>
  </footer>
);

// Export to window for cross-script access
Object.assign(window, {
  Logo, TopBar, Header, Footer, MegaMenu, IconBtn, I,
  NAV_ITEMS, LINES, CATEGORIES_MM, HAIR_TYPES,
});
