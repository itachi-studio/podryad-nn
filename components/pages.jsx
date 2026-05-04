/* Interior pages — About, Services, Projects, Materials, Contacts */

function AboutPage({ go }) {
  return (
    <main>
      <PageHead
        crumb="О компании"
        title={<>Надёжность<br/>и рост</>}
        lead="Команда с практическим опытом работы на крупных объектах. С 2019 года выполняем дорожные и земляные работы для крупнейших девелоперов и государственных заказчиков Казахстана."
      />

      {/* Mission band — full width photo + text */}
      <section className="section">
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
            <div style={{ aspectRatio: '4/5', overflow: 'hidden', position: 'relative' }}>
              <img src="assets/p2-0.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', left: 0, bottom: 0, width: 80, height: 48, background: 'var(--cyan)' }}></div>
            </div>
            <div>
              <SectionLabel>Кто мы</SectionLabel>
              <p style={{ fontSize: 22, lineHeight: 1.45, color: 'var(--ink)', fontWeight: 500 }}>
                ТОО «Podryad NN» — подрядчик полного цикла по земляным и дорожным работам в Астане и регионах Казахстана.
              </p>
              <p className="mt-24" style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--ink)' }}>
                Мы берёмся за объекты, от которых отказываются другие. Сложные грунты, сжатые сроки, объёмы до 180 000 м³ — наша зона ответственности. Работаем с BI Group, Базис-А, выполняем государственные заказы.
              </p>
              <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'var(--line)', border: '1px solid var(--line)' }}>
                {[
                  { v: '2019', l: 'Год основания' },
                  { v: '40+', l: 'Реализованных объектов' },
                  { v: '180К', l: 'м³ — рекордная выемка' },
                  { v: '15 м', l: 'Глубина котлованов' },
                ].map((s, i) => (
                  <div key={i} style={{ background: 'var(--paper)', padding: 24 }}>
                    <div className="display" style={{ fontSize: 36, color: 'var(--navy)' }}>{s.v}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 8 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: 'var(--paper-2)' }}>
        <div className="wrap">
          <h2 className="display" style={{ fontSize: 'clamp(40px, 5vw, 68px)' }}>
            Принципы работы
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, marginTop: 56 }}>
            {[
              { t: 'Технология', d: 'Работаем по технологическим нормам и стандартам. Соблюдаем послойное уплотнение грунта, контроль плотности, проектные отметки.' },
              { t: 'Прозрачность', d: 'Финансовая отчётность подтверждена КГД РК. Низкий риск налогоплательщика. Все договоры и акты — официально.' },
              { t: 'Ответственность', d: 'Сдаём объект в согласованные сроки. Без доработок и переделок. Гарантируем соответствие требованиям заказчика.' },
            ].map((v, i) => (
              <div key={i} style={{ background: 'var(--paper)', padding: 32, borderLeft: '4px solid var(--cyan)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, letterSpacing: '0.06em', color: 'var(--cyan)' }}>0{i + 1}</div>
                <h3 className="display" style={{ fontSize: 24, marginTop: 16, marginBottom: 16 }}>{v.t}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--ink)' }}>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Finance — same component as home */}
      <section className="section">
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 80, alignItems: 'flex-start' }}>
            <div>
              <h2 className="display" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
                Финансовая<br/>прозрачность
              </h2>
              <p className="lead mt-24">
                Налоговые отчисления компании за последние 4 года. Цифры подтверждены КГД РК.
              </p>
              <div className="badge mt-32">
                <span style={{ width: 8, height: 8, background: 'var(--cyan)' }}></span>
                Низкий риск налогоплательщика
              </div>
            </div>
            <div>
              <RevenueBars />
            </div>
          </div>
        </div>
      </section>

      <HomeCTA go={go} />
    </main>
  );
}

/* ============================================================ */
function ServicesPage({ go }) {
  const services = [
    { id: 'earth', t: 'Земляные работы', img: 'assets/p3-0.jpg', d: 'Разработка котлованов любой сложности. Работаем с грунтами всех категорий, включая скальные. Глубина до 15 метров, объёмы до 180 000 м³ на одном объекте.', items: ['Котлованы под фундаменты зданий', 'Траншеи под инженерные сети', 'Послойное уплотнение грунта', 'Контроль плотности и отметок', 'Осушение водонасыщенных участков'] },
    { id: 'road', t: 'Дорожные работы', img: 'assets/p7-3.jpg', d: 'Работаем с любыми типами грунта и объёмами — от частных объектов до крупных строительных площадок.', items: ['Устройство временных подъездных дорог', 'Подготовка основания под покрытие', 'Планировка территорий', 'Послойное уплотнение слоёв', 'Устройство щебёночных оснований'] },
    { id: 'demo', t: 'Демонтажные работы', img: 'assets/p4-2.jpg', d: 'Комплексный демонтаж зданий, сооружений и конструкций. Опыт демонтажа стадиона по заказу BI Group.', items: ['Демонтаж промышленных объектов', 'Снос ветхих зданий', 'Разборка железобетонных конструкций', 'Вывоз и утилизация отходов', 'Расчистка и планировка площадки'] },
    { id: 'site', t: 'Подготовка площадок', img: 'assets/p4-4.jpg', d: 'Полный цикл подготовки строительной площадки — от расчистки до выноса проекта в натуру и устройства основания.', items: ['Расчистка и снос растительности', 'Срезка плодородного слоя', 'Вертикальная планировка', 'Устройство временных коммуникаций', 'Ограждение и подъездные пути'] },
  ];

  return (
    <main>
      <PageHead
        crumb="Услуги"
        title="Масштаб работ"
        lead="Полный цикл земляных и дорожных работ под одну ответственность. Берёмся за сложные объекты, на которых другие подрядчики останавливаются."
      />

      <section className="section">
        <div className="wrap">
          {services.map((s, i) => (
            <div key={s.id} id={s.id} style={{
              display: 'grid',
              gridTemplateColumns: i % 2 === 0 ? '1fr 1.2fr' : '1.2fr 1fr',
              gap: 56,
              padding: '64px 0',
              borderTop: i > 0 ? '1px solid var(--line)' : 'none',
              alignItems: 'center',
            }}>
              <div style={{ aspectRatio: '4/3', overflow: 'hidden', order: i % 2 === 0 ? 0 : 1 }}>
                <img src={s.img} alt={s.t} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, color: 'var(--cyan)', letterSpacing: '0.08em' }}>0{i + 1}</div>
                <h2 className="display mt-16" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>{s.t}</h2>
                <p className="lead mt-24">{s.d}</p>
                <ul className="bullet-list mt-32">
                  {s.items.map((it, j) => <li key={j}>{it}</li>)}
                </ul>
                <button className="btn mt-32" onClick={() => go('contacts')}>
                  Заказать услугу <span className="arrow">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process band — slide 7 process steps */}
      <section className="section navy-band">
        <div className="wrap">
          <h2 className="display" style={{ fontSize: 'clamp(40px, 5vw, 68px)', color: 'var(--paper)' }}>
            Как мы работаем
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginTop: 56 }}>
            {[
              { n: '01', t: 'Анализируем участок', d: 'Оценка грунта, объёмов, условий. Выявление рисков. Предварительное техническое решение.' },
              { n: '02', t: 'Подбираем технологию', d: 'Оптимальная технология под конкретный грунт. Подбор техники и ресурсов. План-график работ.' },
              { n: '03', t: 'Выполняем с контролем', d: 'Работа по нормам и стандартам. Контроль каждого этапа. Соблюдение сроков и безопасность.' },
              { n: '04', t: 'Сдаём объект', d: 'Финальная проверка. Сдача без доработок. Гарантия соответствия требованиям заказчика.' },
            ].map(s => (
              <div key={s.n} style={{ borderTop: '2px solid var(--cyan)', paddingTop: 24 }}>
                <div className="display" style={{ fontSize: 32, color: 'var(--paper)' }}>{s.n}</div>
                <h4 style={{ fontFamily: 'var(--font-text)', fontWeight: 700, fontSize: 16, color: 'var(--paper)', marginTop: 16, marginBottom: 12 }}>{s.t}</h4>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeCTA go={go} />
    </main>
  );
}

/* ============================================================ */
function ProjectsPage({ go }) {
  const projects = [
    { client: 'Министерство внутренних дел РК', obj: 'МВД, г. Астана', year: '2024', img: 'assets/p4-1.jpg', stat: '180 000 м³', desc: 'Выемка грунта — 180 000 м³. Глубина — до 10 метров. Работы выполнены в полном объёме без отклонений от технических требований.', featured: true },
    { client: 'BI Group', obj: 'Демонтаж стадиона, г. Астана', year: '2023', img: 'assets/p4-2.jpg', stat: 'Демонтаж', desc: 'Комплекс демонтажных работ на территории спортивного объекта. Разборка несущих конструкций, вывоз и утилизация строительных отходов.' },
    { client: 'Базис-А', obj: 'ЖК «Аман», г. Астана', year: '2024', img: 'assets/p4-4.jpg', stat: 'Земляные работы', desc: 'Подготовка строительных площадок. Земляные работы и планировка территории под жилой комплекс.' },
    { client: 'Базис-А', obj: 'ЖК «Монако», г. Астана', year: '2024', img: 'assets/p4-0.jpg', stat: 'Подготовка площадки', desc: 'Подготовка строительных площадок. Земляные работы и планировка территории.' },
    { client: 'Частный заказчик', obj: 'Котлован под производственный комплекс', year: '2023', img: 'assets/p7-5.jpg', stat: '15 м глубины', desc: 'Разработка котлована глубиной 15 метров под фундамент производственного комплекса. Работа в стеснённых условиях.' },
    { client: 'Девелоперская компания', obj: 'Подъездные дороги к ЖК', year: '2022', img: 'assets/p7-3.jpg', stat: '4,2 км', desc: 'Устройство временных подъездных дорог общей протяжённостью 4,2 км. Подготовка основания, послойное уплотнение, щебёночное покрытие.' },
  ];

  return (
    <main>
      <PageHead
        crumb="Проекты"
        title={<>Реализованные<br/>проекты</>}
        lead="Работаем на реальных объектах, а не на словах. Государственные заказы, крупнейшие застройщики Казахстана, частные клиенты."
      />

      <section className="section">
        <div className="wrap">
          {/* Featured */}
          <article style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', marginBottom: 56 }}>
            <div className="proj-info">
              <div>
                <div className="display" style={{ fontSize: 28, color: 'var(--paper)' }}>{projects[0].client}</div>
              </div>
              <div className="field">
                <span className="label">Объект</span>
                <span className="field-value">{projects[0].obj}</span>
              </div>
              <div className="field">
                <span className="label">Описание</span>
                <span className="field-value" style={{ fontWeight: 400, fontSize: 14, lineHeight: 1.6, opacity: 0.9 }}>
                  {projects[0].desc}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                <span style={{ padding: '6px 12px', background: 'var(--cyan)', color: 'var(--navy)', fontSize: 12, fontWeight: 700 }}>{projects[0].stat}</span>
                <span style={{ padding: '6px 12px', background: 'rgba(255,255,255,0.1)', color: 'var(--paper)', fontSize: 12, fontWeight: 700 }}>{projects[0].year}</span>
              </div>
            </div>
            <div style={{ background: 'var(--navy)' }}>
              <img src={projects[0].img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: 420 }} />
            </div>
          </article>

          {/* Grid of remaining */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
            {projects.slice(1).map((p, i) => (
              <article key={i} style={{ background: 'var(--paper)', border: '1px solid var(--line)' }}>
                <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
                  <img src={p.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: 24 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 12 }}>
                    <span>{p.year}</span>
                    <span style={{ color: 'var(--cyan)', fontWeight: 700 }}>{p.stat}</span>
                  </div>
                  <h3 className="display" style={{ fontSize: 22, marginBottom: 8 }}>{p.client}</h3>
                  <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)', marginBottom: 12 }}>{p.obj}</p>
                  <p style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--muted)' }}>{p.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted-by band */}
      <section className="section navy-band" style={{ paddingTop: 64, paddingBottom: 64 }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64, alignItems: 'center' }}>
            <div>
              <SectionLabel onNavy>Нам доверяют</SectionLabel>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
                Среди наших заказчиков — крупнейшие застройщики Казахстана и государственные структуры.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'rgba(255,255,255,0.12)' }}>
              {['BI Group', 'Базис-А', 'МВД РК', 'Частные'].map(c => (
                <div key={c} style={{
                  background: 'var(--navy)', padding: '32px 16px',
                  textAlign: 'center',
                  fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18,
                  color: 'var(--paper)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 96,
                }}>{c}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HomeCTA go={go} />
    </main>
  );
}

/* ============================================================ */
function MaterialsPage({ go }) {
  const mats = [
    { name: 'Песок', img: 'assets/p5-7.jpg', desc: 'Строительный, мытый, карьерный. Различные модули крупности под бетонные работы и обратную засыпку.', specs: ['Мк 1.5–2.5', 'ГОСТ 8736-2014', 'Карьеры Акмолинской области'] },
    { name: 'Щебень', img: 'assets/p5-6.jpg', desc: 'Гранитный и гравийный щебень для бетона, дорожного основания и устройства подъездных путей.', specs: ['Фракции 5–20, 20–40, 40–70', 'Прочность М1200', 'ГОСТ 8267-93'] },
    { name: 'Отсев', img: 'assets/p5-5.jpg', desc: 'Отсев дробления — для устройства оснований, тротуарной плитки, благоустройства.', specs: ['Фракция 0–5 мм', 'Гранитный / гравийный', 'Чистый, без примесей'] },
    { name: 'Дресва', img: 'assets/p5-4.jpg', desc: 'Природный материал для устройства подушек под дорожное покрытие и обратной засыпки.', specs: ['Фракция 0–70 мм', 'Карьерная разработка', 'Объёмы от 100 м³'] },
    { name: 'Бутовый камень', img: 'assets/p5-3.jpg', desc: 'Природный камень для устройства фундаментов, подпорных стен, габионов и берегоукрепления.', specs: ['Размер 150–500 мм', 'Прочность М1200+', 'Морозостойкость F300'] },
    { name: 'Скальный грунт', img: 'assets/p5-1.jpg', desc: 'Разрабатываемый скальный грунт — для устройства насыпей, оснований, обратных засыпок.', specs: ['Любые объёмы', 'Сертификаты качества', 'Доставка самосвалами'] },
  ];

  return (
    <main>
      <PageHead
        crumb="Материалы"
        title={<>Поставка<br/>материалов</>}
        lead="Закрываем объект полностью — от разработки до поставки. Работаем напрямую с карьерами, контролируем качество на каждом этапе."
      />

      <section className="section">
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
            {mats.map(m => (
              <article key={m.name} style={{ background: 'var(--paper)', border: '1px solid var(--line)' }}>
                <div className="mat-strip" style={{ aspectRatio: '4/3' }}>
                  <div className="photo" style={{ aspectRatio: '4/3' }}>
                    <img src={m.img} alt={m.name} />
                  </div>
                  <div className="label-bar">{m.name}</div>
                </div>
                <div style={{ padding: 24 }}>
                  <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--ink)' }}>{m.desc}</p>
                  <ul className="bullet-list mt-24" style={{ gap: 6 }}>
                    {m.specs.map((s, i) => <li key={i} style={{ fontSize: 13 }}>{s}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics band */}
      <section className="section" style={{ background: 'var(--paper-2)' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
            <div>
              <SectionLabel>Логистика и контроль</SectionLabel>
              <h2 className="display" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
                Своя логистика —<br/>свои сроки
              </h2>
              <p className="lead mt-24">
                Работаем напрямую с поставщиками. Контролируем качество материалов на каждом этапе.
              </p>
              <ul className="bullet-list mt-32">
                <li>Прямые контракты с карьерами Акмолинской области</li>
                <li>Самосвалы 10, 15, 20, 25 тонн — собственные и партнёрские</li>
                <li>Входной контроль каждой партии — паспорт качества</li>
                <li>Доставка по Астане и регионам Казахстана</li>
                <li>Объёмы — от одного самосвала до 100 000 м³</li>
              </ul>
            </div>
            <div style={{ aspectRatio: '4/5', overflow: 'hidden' }}>
              <img src="assets/p5-2.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      <HomeCTA go={go} />
    </main>
  );
}

/* ============================================================ */
function ContactsPage({ go }) {
  const [submitted, setSubmitted] = React.useState(false);
  return (
    <main>
      <PageHead
        crumb="Контакты"
        title="Контакты"
        lead="Расскажите о вашем объекте. Оценим грунт, объёмы и сроки. Подготовим коммерческое предложение в течение 48 часов."
      />

      <section className="section">
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'flex-start' }}>
            {/* Info */}
            <div>
              <SectionLabel>Реквизиты</SectionLabel>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>Телефон</div>
                  <a href="tel:+77477778088" className="display" style={{ fontSize: 36, color: 'var(--navy)' }}>+7 747 777 8088</a>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>Email</div>
                  <a href="mailto:info@podryad-nn.kz" style={{ fontSize: 22, color: 'var(--ink)', fontWeight: 600 }}>info@podryad-nn.kz</a>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>Адрес</div>
                  <p style={{ fontSize: 16, lineHeight: 1.5 }}>город Астана,<br/>ул. Бейімбет Майлина, д. 1А</p>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>Юр. лицо</div>
                  <p style={{ fontSize: 14, lineHeight: 1.5 }}>ТОО «Podryad NN»<br/>БИН 210340034563</p>
                </div>
              </div>

              <div className="badge mt-48">
                <span style={{ width: 8, height: 8, background: 'var(--cyan)' }}></span>
                Низкий риск налогоплательщика
                <span className="sub">(по данным КГД)</span>
              </div>
            </div>

            {/* Form */}
            <div style={{ background: 'var(--paper-2)', padding: 40 }}>
              <h2 className="display" style={{ fontSize: 32, marginBottom: 24 }}>
                Оставить заявку
              </h2>
              {submitted ? (
                <div style={{ padding: 24, background: 'var(--paper)', borderLeft: '4px solid var(--cyan)' }}>
                  <p style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Заявка отправлена</p>
                  <p style={{ fontSize: 14, color: 'var(--muted)' }}>Свяжемся в течение рабочего дня.</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                  <div className="form-row"><label>Имя</label><input required placeholder="Как к вам обращаться" /></div>
                  <div className="form-row"><label>Телефон</label><input required type="tel" placeholder="+7" /></div>
                  <div className="form-row"><label>Email</label><input type="email" placeholder="company@mail.kz" /></div>
                  <div className="form-row"><label>Тип работ</label>
                    <select style={{ font: 'inherit', padding: '12px 14px', background: 'var(--paper)', border: '1px solid var(--line)', fontSize: 15 }}>
                      <option>Земляные работы</option>
                      <option>Дорожные работы</option>
                      <option>Демонтажные работы</option>
                      <option>Поставка материалов</option>
                      <option>Подготовка площадки</option>
                    </select>
                  </div>
                  <div className="form-row"><label>Опишите объект</label><textarea placeholder="Локация, объём, сроки" /></div>
                  <button type="submit" className="btn" style={{ width: '100%', justifyContent: 'center' }}>
                    Отправить заявку <span className="arrow">→</span>
                  </button>
                  <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: 12 }}>
                    Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="ph" style={{ height: 360, position: 'relative' }}>
            <div style={{ textAlign: 'center' }}>
              <div className="display" style={{ fontSize: 28, color: 'var(--navy)' }}>2GIS / Google Maps</div>
              <p style={{ marginTop: 8, fontSize: 13 }}>г. Астана, ул. Бейімбет Майлина, 1А</p>
            </div>
          </div>
        </div>
      </section>

      <HomeCTA go={go} />
    </main>
  );
}

Object.assign(window, { AboutPage, ServicesPage, ProjectsPage, MaterialsPage, ContactsPage });
