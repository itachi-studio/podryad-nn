/* Shared: Logo, Nav, Footer, helpers */

const NAV_ITEMS = [
  { id: 'home', label: 'Главная' },
  { id: 'about', label: 'О компании' },
  { id: 'services', label: 'Услуги' },
  { id: 'projects', label: 'Проекты' },
  { id: 'materials', label: 'Материалы' },
  { id: 'contacts', label: 'Контакты' },
];

function Logo({ onNavy, onClick, size = 'md' }) {
  const px = size === 'lg' ? 48 : 36;
  return (
    <div className="logo" onClick={onClick}>
      <div className={"logo-mark" + (onNavy ? " on-navy" : "")} style={{ width: px, height: px }}>
        <span></span>
        <span className="stripe-mid"></span>
        <span></span>
      </div>
      <div className="logo-text">
        <div className={"logo-name" + (onNavy ? " on-navy" : "")} style={size === 'lg' ? { fontSize: 22 } : null}>
          Podryad <b>NN</b>
        </div>
        <div className={"logo-tag" + (onNavy ? " on-navy" : "")}>строительная компания</div>
      </div>
    </div>
  );
}

function Nav({ page, go }) {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  const goAndClose = (id) => { setOpen(false); go(id); };
  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <Logo onClick={() => go('home')} />
          <nav className="nav-links">
            {NAV_ITEMS.map(n => (
              <a
                key={n.id}
                className={"nav-link" + (page === n.id ? " active" : "")}
                onClick={() => go(n.id)}
              >{n.label}</a>
            ))}
          </nav>
          <div className="nav-cta">
            <a className="nav-phone" href="tel:+77477778088">+7 747 777 8088</a>
            <button className="btn" onClick={() => go('contacts')}>
              Оставить заявку <span className="arrow">→</span>
            </button>
            <button
              className={"burger" + (open ? " open" : "")}
              onClick={() => setOpen(o => !o)}
              aria-label="Меню"
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>
      <div className={"mobile-menu" + (open ? " open" : "")}>
        <div className="top">
          <Logo onNavy onClick={() => goAndClose('home')} />
          <button
            className="burger open"
            onClick={() => setOpen(false)}
            aria-label="Закрыть"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
        <div className="links">
          {NAV_ITEMS.map(n => (
            <a
              key={n.id}
              className={page === n.id ? "active" : ""}
              onClick={() => goAndClose(n.id)}
            >{n.label}</a>
          ))}
        </div>
        <div className="meta">
          <div className="lbl">Телефон</div>
          <a href="tel:+77477778088">+7 747 777 8088</a>
          <div className="lbl">Email</div>
          <a href="mailto:info@podryad-nn.kz">info@podryad-nn.kz</a>
          <div className="lbl">Адрес</div>
          <a>г. Астана, ул. Бейімбет Майлина, 1А</a>
          <button className="btn cyan" style={{ marginTop: 24, width: '100%', justifyContent: 'center' }} onClick={() => goAndClose('contacts')}>
            Оставить заявку <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </>
  );
}

function Footer({ go }) {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Logo onNavy size="lg" onClick={() => go('home')} />
            <p style={{ marginTop: 24, color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 1.6, maxWidth: 360 }}>
              Эксперты в дорожных и земляных работах. Создаём основу для масштабных проектов в Астане и по всему Казахстану с 2019 года.
            </p>
          </div>
          <div>
            <h3>Навигация</h3>
            {NAV_ITEMS.map(n => <a key={n.id} onClick={() => go(n.id)}>{n.label}</a>)}
          </div>
          <div>
            <h3>Услуги</h3>
            <a onClick={() => go('services')}>Земляные работы</a>
            <a onClick={() => go('services')}>Дорожные работы</a>
            <a onClick={() => go('services')}>Демонтажные работы</a>
            <a onClick={() => go('materials')}>Поставка материалов</a>
            <a onClick={() => go('services')}>Подготовка площадок</a>
          </div>
          <div>
            <h3>Контакты</h3>
            <a href="tel:+77477778088">+7 747 777 8088</a>
            <a href="mailto:info@podryad-nn.kz">info@podryad-nn.kz</a>
            <a>г. Астана, ул. Бейімбет Майлина, 1А</a>
            <a style={{ marginTop: 12, color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>ТОО «Podryad NN»<br/>БИН 210340034563</a>
          </div>
        </div>
        <div className="bottom">
          <span>© 2019—2026 ТОО «Podryad NN»</span>
          <span>Astana, Kazakhstan</span>
        </div>
      </div>
    </footer>
  );
}

function SectionLabel({ children, onNavy }) {
  return <div className={"section-label" + (onNavy ? " on-navy" : "")}>{children}</div>;
}

function PageHead({ crumb, title, lead }) {
  return (
    <section className="page-head">
      <div className="wrap">
        <div className="crumbs">
          <a onClick={() => location.hash = '#home'} style={{ color: 'var(--muted)', cursor: 'pointer' }}>Главная</a>
          <span>/</span>
          {crumb}
        </div>
        <h1 className="display">{title}</h1>
        {lead && <p className="lead mt-32" style={{ maxWidth: 720 }}>{lead}</p>}
      </div>
    </section>
  );
}

function RevenueBars({ onNavy }) {
  const data = [
    { y: '2022', v: 20618264, label: '20 618 264 ₸' },
    { y: '2023', v: 23830450, label: '23 830 450 ₸' },
    { y: '2024', v: 23028202, label: '23 028 202 ₸' },
    { y: '2025', v: 45296683, label: '45 296 683 ₸', cur: true },
  ];
  const max = Math.max(...data.map(d => d.v));
  const yearStyle = onNavy
    ? { background: 'rgba(255,255,255,0.08)', color: 'var(--paper)' }
    : null;
  const valStyle = onNavy ? { color: 'var(--paper)' } : null;
  return (
    <div className="bars">
      {data.map(d => (
        <div className="bar-row" key={d.y}>
          <span className="y" style={yearStyle}>{d.y}</span>
          <div className="b-track">
            <div
              className={"b-fill" + (d.cur ? " cur" : "")}
              style={{
                width: `${(d.v / max) * 70}%`,
                background: d.cur ? 'var(--cyan)' : (onNavy ? 'rgba(255,255,255,0.85)' : 'var(--navy)'),
              }}
            ></div>
            <span className="b-val" style={valStyle}>{d.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { Logo, Nav, Footer, SectionLabel, PageHead, RevenueBars, NAV_ITEMS });
