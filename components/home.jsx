/* Home page — mirrors slide 1 + 2 hero feel */

function HomeHero({ go }) {
  return (
    <section style={{ background: 'var(--paper)', position: 'relative' }}>
      <div className="wrap" style={{ paddingTop: 56, paddingBottom: 0 }}>
        <h1 className="display" style={{
          fontSize: 'clamp(48px, 6.5vw, 92px)',
          maxWidth: 1100,
        }}>
          Эксперты в дорожных<br/>и земляных работах
        </h1>
        <p className="lead mt-24" style={{ fontSize: 22, color: 'var(--ink)', maxWidth: 720 }}>
          Создаём основу для масштабных проектов
        </p>

        {/* hero photo full bleed */}
        <div style={{ marginTop: 48, position: 'relative', width: '100%', aspectRatio: '21/9', overflow: 'hidden', background: 'var(--navy)' }}>
          <img src="assets/p1-1.jpg" alt="Дорожные работы" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          {/* corner squares like slide 1 */}
          <div style={{ position: 'absolute', left: 0, bottom: 0, display: 'flex' }}>
            <div style={{ width: 56, height: 56, background: 'var(--cyan)' }}></div>
            <div style={{ width: 56, height: 56, background: 'var(--navy)' }}></div>
          </div>
          {/* CTA over photo */}
          <div style={{
            position: 'absolute', right: 32, bottom: 32,
            display: 'flex', gap: 10,
          }}>
            <button className="btn cyan" onClick={() => go('contacts')}>
              Обсудить проект <span className="arrow">→</span>
            </button>
            <button className="btn ghost on-navy" onClick={() => go('services')} style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)' }}>
              Услуги
            </button>
          </div>
        </div>
      </div>

      {/* Stat strip below hero */}
      <div className="wrap" style={{ paddingTop: 48, paddingBottom: 80 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
          {[
            { v: '180 000', u: 'м³', l: 'Выемка грунта на одном объекте' },
            { v: '15', u: 'м', l: 'Глубина котлованов' },
            { v: '6+', u: 'лет', l: 'На рынке Казахстана' },
            { v: '40+', u: '', l: 'Реализованных объектов' },
          ].map((s, i) => (
            <div key={i} style={{
              padding: '32px 24px',
              borderRight: i < 3 ? '1px solid var(--line)' : 'none',
            }}>
              <div className="display" style={{ fontSize: 56, color: 'var(--navy)' }}>
                {s.v}<span style={{ fontSize: 22, color: 'var(--cyan)', marginLeft: 8 }}>{s.u}</span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 12, lineHeight: 1.4 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* mirrors slide 2 layout — "О компании" + tasks list + revenue bars */
function HomeAbout({ go }) {
  return (
    <section className="section" style={{ background: 'var(--paper)' }}>
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 80 }}>
          <div style={{ position: 'relative' }}>
            <div style={{ aspectRatio: '3/4', overflow: 'hidden' }}>
              <img src="assets/p1-0.jpg" alt="ЖК Аман" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ position: 'absolute', left: 0, bottom: -1, width: 96, height: 56, background: 'var(--cyan)' }}></div>
          </div>
          <div>
            <h2 className="display" style={{ fontSize: 'clamp(48px, 5.5vw, 76px)' }}>
              Надёжность<br/>и рост
            </h2>

            <SectionLabel>О компании</SectionLabel>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--ink)' }}>
              Команда с практическим опытом работы на крупных объектах
            </p>

            <div className="mt-48">
              <p className="sub-h">С какими задачами к нам приходят:</p>
              <ul className="bullet-list">
                <li>Сложные грунты и нестабильные основания</li>
                <li>Сжатые сроки строительства</li>
                <li>Большие объёмы работ</li>
                <li>Необходимость подрядчика «под ключ»</li>
              </ul>
            </div>

            <div className="mt-48">
              <p className="sub-h">Что мы делаем:</p>
              <ul className="bullet-list">
                <li>Устройство временных подъездных дорог</li>
                <li>Подготовка основания под дорожное покрытие</li>
                <li>Планировка территорий</li>
                <li>Послойное уплотнение грунта</li>
                <li>Осушение сложных участков</li>
              </ul>
            </div>

            <button className="btn mt-48" onClick={() => go('about')}>
              Подробнее о компании <span className="arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Financial transparency band — mirrors bottom of slide 2 */
function HomeFinance() {
  return (
    <section className="section" style={{ background: 'var(--paper-2)' }}>
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 80, alignItems: 'flex-start' }}>
          <div>
            <h2 className="display" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
              Финансовая<br/>прозрачность
            </h2>
            <p className="lead mt-24">
              Налоговые отчисления компании за последние 4 года. Цифры подтверждены Комитетом государственных доходов РК.
            </p>
            <div className="badge mt-32">
              <span style={{ width: 8, height: 8, background: 'var(--cyan)' }}></span>
              Низкий риск налогоплательщика
              <span className="sub">(по данным КГД)</span>
            </div>
          </div>
          <div>
            <div style={{ marginBottom: 18, fontSize: 13, fontWeight: 700, letterSpacing: '0.04em', color: 'var(--muted)', textTransform: 'uppercase' }}>
              Налоговые отчисления, тенге
            </div>
            <RevenueBars />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Services preview — mirrors slide 3 split layout */
function HomeServices({ go }) {
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="display" style={{ fontSize: 'clamp(48px, 5.5vw, 80px)', marginBottom: 64 }}>
          Масштаб работ
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 56, marginBottom: 80, alignItems: 'flex-start' }}>
          <div>
            <SectionLabel>Дорожные работы</SectionLabel>
            <p className="lead">
              Работаем с любыми типами грунта и объёмами — от частных объектов до крупных строительных площадок.
            </p>
            <p className="sub-h mt-32">Ключевая компетенция:</p>
            <ul className="bullet-list">
              <li>Устройство временных подъездных дорог</li>
              <li>Подготовка основания</li>
              <li>Планировка территории</li>
              <li>Послойное уплотнение грунта</li>
              <li>Осушение участков</li>
            </ul>
          </div>
          <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
            <img src="assets/p7-3.jpg" alt="Дорожные работы" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 56, alignItems: 'flex-start' }}>
          <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
            <img src="assets/p3-0.jpg" alt="Земляные работы" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <SectionLabel>Земляные работы</SectionLabel>
            <p className="lead">
              Работаем по технологии — без рисков переделки и просадок.
            </p>
            <ul className="bullet-list mt-32">
              <li>Разработка котлованов любой сложности</li>
              <li>Глубина до 15 метров</li>
              <li>До 180 000 м³ на одном объекте</li>
              <li>Подготовка строительных площадок</li>
            </ul>
            <button className="btn mt-32" onClick={() => go('services')}>
              Все услуги <span className="arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Featured project — full slide-4 style */
function HomeProjects({ go }) {
  return (
    <section className="section" style={{ background: 'var(--paper-2)' }}>
      <div className="wrap">
        <h2 className="display" style={{ fontSize: 'clamp(48px, 5.5vw, 80px)' }}>
          Реализованные<br/>проекты
        </h2>

        {/* Featured: МВД РК */}
        <div className="mt-64" style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: 0 }}>
          <div className="proj-info">
            <div>
              <div className="display" style={{ fontSize: 28, color: 'var(--paper)' }}>
                Министерство<br/>внутренних дел РК
              </div>
            </div>
            <div className="field">
              <span className="label">Объект</span>
              <span className="field-value">МВД, г. Астана</span>
            </div>
            <div className="field">
              <span className="label">Описание</span>
              <span className="field-value" style={{ fontWeight: 400, fontSize: 14, lineHeight: 1.6, opacity: 0.92 }}>
                Выемка грунта — 180 000 м³<br/>
                Глубина — до 10 метров<br/>
                Работы выполнены в полном объёме<br/>
                Без отклонений от технических требований
              </span>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
              <span style={{ padding: '6px 12px', background: 'var(--cyan)', color: 'var(--navy)', fontSize: 12, fontWeight: 700 }}>180 000 м³</span>
              <span style={{ padding: '6px 12px', background: 'rgba(255,255,255,0.1)', color: 'var(--paper)', fontSize: 12, fontWeight: 700 }}>2024</span>
            </div>
          </div>
          <div style={{ background: 'var(--navy)' }}>
            <img src="assets/p4-1.jpg" alt="МВД РК" style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: 380 }} />
          </div>
        </div>

        {/* Two more — BI Group + Базис-А */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 32 }}>
          <article style={{ background: 'var(--paper)' }}>
            <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
              <img src="assets/p4-2.jpg" alt="BI Group" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ padding: 28 }}>
              <h3 className="display" style={{ fontSize: 28, marginBottom: 16 }}>BI Group</h3>
              <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6 }}>Объект</div>
              <p style={{ fontWeight: 700, fontSize: 15 }}>Демонтаж стадиона, г. Астана</p>
              <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6, marginTop: 16 }}>Описание</div>
              <p style={{ fontSize: 14, color: 'var(--ink)' }}>Комплекс демонтажных работ</p>
            </div>
          </article>
          <article style={{ background: 'var(--paper)' }}>
            <div style={{ aspectRatio: '4/3', overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
              <img src="assets/p4-4.jpg" alt="ЖК Аман" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <img src="assets/p4-0.jpg" alt="ЖК Монако" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ padding: 28 }}>
              <h3 className="display" style={{ fontSize: 28, marginBottom: 16 }}>Базис-А</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6 }}>Объект</div>
                  <p style={{ fontWeight: 700, fontSize: 14 }}>ЖК «Аман», г. Астана</p>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6 }}>Объект</div>
                  <p style={{ fontWeight: 700, fontSize: 14 }}>ЖК «Монако», г. Астана</p>
                </div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6, marginTop: 16 }}>Описание</div>
              <p style={{ fontSize: 14, color: 'var(--ink)', lineHeight: 1.5 }}>Подготовка строительных площадок. Земляные работы и планировка территории.</p>
            </div>
          </article>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 56 }}>
          <button className="btn ghost" onClick={() => go('projects')}>
            Все проекты <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* Materials preview — mirrors slide 5 */
function HomeMaterials({ go }) {
  const items = [
    { name: 'Песок', img: 'assets/p5-7.jpg' },
    { name: 'Щебень', img: 'assets/p5-6.jpg' },
    { name: 'Отсев', img: 'assets/p5-5.jpg' },
    { name: 'Дресва', img: 'assets/p5-4.jpg' },
    { name: 'Бутовый камень', img: 'assets/p5-3.jpg' },
  ];
  return (
    <section className="section" style={{ background: 'var(--navy)', color: 'var(--paper)', position: 'relative', overflow: 'hidden' }}>
      <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 64, alignItems: 'flex-start' }}>
          <div>
            <h2 className="display" style={{ fontSize: 'clamp(48px, 5vw, 72px)', color: 'var(--paper)' }}>
              Поставка<br/>материалов
            </h2>
            <p className="lead on-navy mt-32">
              Закрываем объект полностью — от разработки до поставки. Работаем напрямую с поставщиками и контролируем качество на каждом этапе.
            </p>
            <ul className="bullet-list on-navy mt-32">
              <li>Прямые контракты с карьерами</li>
              <li>Входной контроль каждой партии</li>
              <li>Своя логистика — самосвалы 10–25 т</li>
            </ul>
            <button className="btn cyan mt-32" onClick={() => go('materials')}>
              Все материалы <span className="arrow">→</span>
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
            {items.map(m => (
              <div key={m.name} className="mat-strip" onClick={() => go('materials')}>
                <div className="photo">
                  <img src={m.img} alt={m.name} />
                </div>
                <div className="label-bar">{m.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Tagline section — slide 6 */
function HomeTagline() {
  return (
    <section style={{ position: 'relative', height: 540, overflow: 'hidden' }}>
      <img src="assets/p6-0.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(18,34,68,0.0) 0%, rgba(18,34,68,0.45) 100%)' }}></div>
      <div className="wrap" style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center', paddingTop: 0, paddingBottom: 0 }}>
        <h2 className="display display-on-navy" style={{
          fontSize: 'clamp(40px, 5.5vw, 80px)',
          color: 'var(--ink)',
          textShadow: '0 2px 24px rgba(255,255,255,0.4)',
          letterSpacing: '-0.02em',
        }}>
          Работаем<br/>
          на реальных объектах<br/>
          <span style={{ display: 'inline-block', paddingLeft: 'min(12vw, 180px)' }}>а не на словах</span>
        </h2>
      </div>
    </section>
  );
}

/* Advantages + Process — slide 7 */
function HomeAdvantages({ go }) {
  const advantages = [
    { t: 'Сложные объекты', d: 'Берёмся за объекты, от которых отказываются другие' },
    { t: 'Реальные кейсы', d: 'Подтверждённые объёмы и реальные кейсы' },
    { t: 'Сроки без простоев', d: 'Соблюдаем сроки без простоев для вашего проекта' },
    { t: 'Полный цикл', d: 'Закрываем весь цикл работ под одну ответственность' },
  ];
  const steps = [
    { n: '01.', t: 'Анализируем участок и задачу', items: ['Проводим оценку грунта, объёмов и условий работ', 'Выявляем риски и особенности объекта', 'Формируем предварительное техническое решение'] },
    { n: '02.', t: 'Подбираем технологию выполнения работ', items: ['Определяем оптимальную технологию под конкретный грунт и задачу', 'Подбираем технику и ресурсы', 'Формируем план-график работ'] },
    { n: '03.', t: 'Выполняем работы с контролем качества', items: ['Работаем по технологическим нормам и стандартам', 'Контролируем каждый этап выполнения', 'Обеспечиваем соблюдение сроков и безопасность'] },
    { n: '04.', t: 'Сдаём объект в согласованные сроки', items: ['Проводим финальную проверку выполненных работ', 'Сдаём объект без доработок и переделок', 'Гарантируем соответствие требованиям заказчика'] },
  ];

  return (
    <section className="section navy-band" style={{ background: 'var(--navy)' }}>
      <div className="wrap">
        <h2 className="display" style={{ fontSize: 'clamp(48px, 5.5vw, 80px)', color: 'var(--paper)' }}>
          Преимущества
        </h2>
        <div style={{ marginTop: 16, fontSize: 18, fontWeight: 700, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Почему выбирают нас
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginTop: 56 }}>
          {advantages.map((a, i) => (
            <div key={i} style={{ background: 'var(--navy-2)', padding: 28, minHeight: 220 }}>
              <div style={{
                width: 48, height: 48,
                background: 'var(--cyan)',
                marginBottom: 24,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy)', fontSize: 18,
              }}>{String(i + 1).padStart(2, '0')}</div>
              <h4 style={{ fontFamily: 'var(--font-text)', fontWeight: 700, fontSize: 18, color: 'var(--paper)', marginBottom: 12 }}>{a.t}</h4>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>{a.d}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 96 }}>
          <h3 className="display" style={{ fontSize: 'clamp(36px, 4vw, 56px)', color: 'var(--paper)' }}>
            Как мы работаем
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 56, marginTop: 48, alignItems: 'flex-start' }}>
            <div style={{ aspectRatio: '3/4', overflow: 'hidden' }}>
              <img src="assets/p7-5.jpg" alt="Процесс работы" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div>
              {steps.map(s => (
                <div key={s.n} className="step-row">
                  <div className="num">{s.n}</div>
                  <div>
                    <h4>{s.t}</h4>
                    {s.items.map((it, i) => <p key={i}>{it}</p>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeCTA({ go }) {
  return (
    <section style={{ background: 'var(--paper)', padding: '80px 0' }}>
      <div className="wrap">
        <div style={{
          background: 'var(--paper-2)',
          padding: '64px',
          display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 48, alignItems: 'center',
          borderLeft: '6px solid var(--cyan)',
        }}>
          <div>
            <h2 className="display" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
              Расскажите о вашем объекте
            </h2>
            <p className="lead mt-24">
              Оценим грунт, объёмы и сроки. Подготовим коммерческое предложение в течение 48 часов.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start' }}>
            <a href="tel:+77477778088" className="display" style={{ fontSize: 36, color: 'var(--navy)' }}>+7 747 777 8088</a>
            <a href="mailto:info@podryad-nn.kz" style={{ fontSize: 16, color: 'var(--ink)', fontWeight: 600 }}>info@podryad-nn.kz</a>
            <button className="btn mt-16" onClick={() => go('contacts')}>
              Оставить заявку <span className="arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage({ go }) {
  return (
    <main>
      <HomeHero go={go} />
      <HomeAbout go={go} />
      <HomeFinance />
      <HomeServices go={go} />
      <HomeProjects go={go} />
      <HomeMaterials go={go} />
      <HomeTagline />
      <HomeAdvantages go={go} />
      <HomeCTA go={go} />
    </main>
  );
}

Object.assign(window, { HomePage, HomeCTA });
