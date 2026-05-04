/* Materials and Contacts pages */

function MaterialsPage({ go }) {
  const materials = [
    { n: '01', name: 'Бутовый камень', photo: 'assets/p5-3.jpg', frac: '70-150 мм', use: 'Фундаменты, подпорные стены, габионы' },
    { n: '02', name: 'Щебень', photo: 'assets/p5-6.jpg', frac: '5-20, 20-40, 40-70 мм', use: 'Дорожное основание, бетон, дренаж' },
    { n: '03', name: 'Отсев', photo: 'assets/p5-5.jpg', frac: '0-5 мм', use: 'Подсыпка, тротуарная плитка, бетон' },
    { n: '04', name: 'Песок', photo: 'assets/p5-7.jpg', frac: 'Карьерный / речной', use: 'Бетон, кладочные растворы, подсыпка' },
    { n: '05', name: 'Дресва', photo: 'assets/p5-4.jpg', frac: '0-10 мм', use: 'Уплотнение, основание дорог' },
  ];
  return (
    <main>
      <PageHead crumb="04 / Материалы" title={<>Поставка<br/>материалов</>} lead="Закрываем объект полностью — от разработки до поставки. Работаем напрямую с поставщиками и контролируем качество на каждом этапе." />

      <section className="section">
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {materials.slice(0, 3).map(m => <MaterialCassette key={m.n} m={m} go={go} />)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24, marginTop: 24 }}>
            {materials.slice(3).map(m => <MaterialCassette key={m.n} m={m} go={go} />)}
          </div>
        </div>
      </section>

      <section className="dark-band section">
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
            <div>
              <Eyebrow light>Контроль качества</Eyebrow>
              <h2 className="display mt-24" style={{ fontSize: 'clamp(40px, 4.5vw, 64px)' }}>
                Качество — на каждом этапе
              </h2>
              <p className="lead mt-32" style={{ color: 'var(--paper)', opacity: 0.8 }}>
                Работаем только с проверенными поставщиками. Каждая партия проходит входной контроль: фракция, чистота, влажность.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {[
                ['Прямые контракты', 'С карьерами и поставщиками — без посредников и наценок'],
                ['Входной контроль', 'Проверка каждой партии перед отгрузкой на объект'],
                ['Документация', 'Сертификаты соответствия, паспорта качества'],
                ['Своя логистика', 'Самосвалы 10-25 тонн, доставка по графику'],
              ].map(([t, d], i) => (
                <div key={i} style={{ padding: '24px 0', borderTop: '1px solid var(--line)', display: 'grid', gridTemplateColumns: '40px 1fr', gap: 24 }}>
                  <span className="mono" style={{ fontSize: 12, letterSpacing: '0.16em', color: 'var(--accent)' }}>0{i + 1}</span>
                  <div>
                    <h3 className="display" style={{ fontSize: 22 }}>{t}</h3>
                    <p style={{ marginTop: 8, color: 'var(--paper)', opacity: 0.7, fontSize: 15 }}>{d}</p>
                  </div>
                </div>
              ))}
              <div style={{ borderTop: '1px solid var(--line)' }}></div>
            </div>
          </div>
        </div>
      </section>

      <HomeCTA go={go} />
    </main>
  );
}

function MaterialCassette({ m, go }) {
  return (
    <article className="cassette" onClick={() => go('contacts')} style={{ cursor: 'pointer' }}>
      <div className="photo"><img src={m.photo} alt={m.name} /></div>
      <div className="body">
        <div className="flex between" style={{ marginBottom: 12 }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--accent)' }}>{m.n} / материал</span>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)' }}>→</span>
        </div>
        <div className="name">{m.name}</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 16, marginTop: 18, paddingTop: 18, borderTop: '1px solid var(--line)' }}>
          <div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase' }}>Фракция</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, marginTop: 6 }}>{m.frac}</div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase' }}>Применение</div>
            <div style={{ fontSize: 13, marginTop: 6, color: 'var(--paper)', opacity: 0.85 }}>{m.use}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

function ContactsPage({ go }) {
  const [sent, setSent] = React.useState(false);
  return (
    <main>
      <PageHead crumb="05 / Контакты" title={<>Свяжитесь<br/>с нами</>} lead="Расскажите о вашем объекте — оценим грунт, объёмы и сроки. Подготовим коммерческое предложение в течение 48 часов." />

      <section className="section">
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 0, border: '1px solid var(--ink)' }}>
            <div style={{ padding: 56, borderRight: '1px solid var(--ink)' }}>
              <Eyebrow>Координаты</Eyebrow>
              <div className="mt-32" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                <div>
                  <div className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase' }}>Телефон</div>
                  <a href="tel:+77477778088" className="display mt-12" style={{ display: 'block', fontSize: 40, textTransform: 'none', letterSpacing: '-0.02em' }}>+7 747 777 8088</a>
                </div>
                <div>
                  <div className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase' }}>Почта</div>
                  <a href="mailto:info@podryad-nn.kz" className="display mt-12" style={{ display: 'block', fontSize: 32, textTransform: 'none', letterSpacing: '-0.02em' }}>info@podryad-nn.kz</a>
                </div>
                <div>
                  <div className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase' }}>Адрес</div>
                  <p className="display mt-12" style={{ fontSize: 22, textTransform: 'none', letterSpacing: '-0.01em', lineHeight: 1.2 }}>
                    г. Астана,<br/>ул. Бейімбет Майлина, д. 1А
                  </p>
                </div>
                <div style={{ borderTop: '1px solid var(--line-light)', paddingTop: 24 }}>
                  <div className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase' }}>Реквизиты</div>
                  <div className="mt-12" style={{ fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.7 }}>
                    ТОО «Podryad NN»<br/>БИН 210340034563
                  </div>
                </div>
              </div>
            </div>
            <div style={{ padding: 56, background: 'var(--paper-2)' }}>
              <Eyebrow>Заявка на расчёт</Eyebrow>
              <h3 className="display mt-16" style={{ fontSize: 32 }}>Опишите объект</h3>
              {sent ? (
                <div className="mt-32" style={{ padding: 32, border: '2px solid var(--ink)', background: 'var(--accent)' }}>
                  <div className="mono" style={{ fontSize: 11, letterSpacing: '0.16em' }}>✓ Заявка отправлена</div>
                  <h4 className="display mt-16" style={{ fontSize: 28 }}>Спасибо!</h4>
                  <p className="mt-16">Свяжемся в течение рабочего дня.</p>
                </div>
              ) : (
                <form className="mt-32" style={{ display: 'flex', flexDirection: 'column', gap: 24 }} onSubmit={e => { e.preventDefault(); setSent(true); }}>
                  <div className="form-row">
                    <label>Имя</label>
                    <input required defaultValue="" placeholder="Как к вам обращаться" />
                  </div>
                  <div className="form-row">
                    <label>Телефон</label>
                    <input required type="tel" placeholder="+7 ___ ___ __ __" />
                  </div>
                  <div className="form-row">
                    <label>Объект</label>
                    <input placeholder="Адрес или название стройплощадки" />
                  </div>
                  <div className="form-row">
                    <label>Тип работ</label>
                    <input placeholder="Земляные / дорожные / демонтаж / поставка" />
                  </div>
                  <div className="form-row">
                    <label>Описание</label>
                    <textarea placeholder="Объёмы, сроки, особенности грунта..."></textarea>
                  </div>
                  <button type="submit" className="btn" style={{ alignSelf: 'flex-start', marginTop: 16 }}>
                    Отправить заявку <span className="arrow">→</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
        <div style={{ height: 480, position: 'relative', overflow: 'hidden' }}>
          <div className="ph" style={{ position: 'absolute', inset: 0 }}>
            <div style={{ textAlign: 'center', maxWidth: 480 }}>
              <div className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: 'var(--muted)' }}>Карта · placeholder</div>
              <div className="display mt-16" style={{ fontSize: 32, color: 'var(--paper)' }}>
                г. Астана,<br/>ул. Бейімбет Майлина, 1А
              </div>
              <div className="mono mt-24" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)' }}>
                51.128° N, 71.430° E
              </div>
            </div>
          </div>
          <div style={{ position: 'absolute', top: 24, left: 24 }}>
            <span className="tag dark">Заменить на интерактивную карту (2GIS / Google Maps)</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--paper-2)' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {[
              { t: 'Время ответа', v: '< 4 часа', d: 'В рабочие часы' },
              { t: 'Расчёт КП', v: '48 часов', d: 'С момента получения данных' },
              { t: 'Выезд на объект', v: 'Бесплатно', d: 'В пределах Астаны' },
            ].map(c => (
              <div key={c.t} style={{ padding: 32, background: 'var(--paper)', border: '1px solid var(--line-light)' }}>
                <div className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase' }}>{c.t}</div>
                <div className="display mt-16" style={{ fontSize: 44, letterSpacing: '-0.03em' }}>{c.v}</div>
                <div className="mt-8" style={{ color: 'var(--muted-light)', fontSize: 14 }}>{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

Object.assign(window, { MaterialsPage, ContactsPage });
