export default function Privacy() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-slate-950" data-testid="privacy-page">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-8" data-testid="privacy-title">
          Політика конфіденційності
        </h1>

        <div className="glass-effect rounded-2xl p-8 space-y-6 text-slate-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              1. Загальні положення
            </h2>
            <p className="leading-relaxed">
              Політика коніденційності TechVision (далі - Компанія) визначає принципи збору, використання та захисту персональних даних користувачів нашого веб-сайту.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              2. Які дані ми збираємо
            </h2>
            <p className="leading-relaxed mb-3">
              Під час використання нашого сайту ми можемо збирати наступну інформацію:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Ім'я та прізвище</li>
              <li>Контактний номер телефону</li>
              <li>Адресу електронної пошти</li>
              <li>Повідомлення та запити, які ви надсилаєте через форму зворотного зв'язку</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              3. Мета використання даних
            </h2>
            <p className="leading-relaxed mb-3">
              Ми використовуємо зібрану інформацію для:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Обробки заявок та запитів</li>
              <li>Зв'язку з клієнтами</li>
              <li>Покращення якості наших послуг</li>
              <li>Надсилання інформації про наші послуги (за вашою згодою)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              4. Захист даних
            </h2>
            <p className="leading-relaxed">
              Ми вживаємо всі необхідні заходи для захисту ваших персональних даних від несанкціонованого доступу, зміни або розголошення. Ми використовуємо сучасні технології шифрування та захисту даних.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              5. Передача даних третім особам
            </h2>
            <p className="leading-relaxed">
              Ми не продаємо, не обмінюємо і не передаємо ваші персональні дані третім особам без вашої згоди, за винятком випадків, передбачених законодавством.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              6. Ваші права
            </h2>
            <p className="leading-relaxed mb-3">
              Ви маєте право:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Отримати доступ до своїх персональних даних</li>
              <li>Вимагати виправлення неточних даних</li>
              <li>Вимагати видалення своїх даних</li>
              <li>Відкликати згоду на обробку даних</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              7. Cookies
            </h2>
            <p className="leading-relaxed">
              Наш сайт може використовувати cookies для покращення вашого досвіду користування. Ви можете налаштувати свій браузер для відхилення cookies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              8. Зміни в політиці
            </h2>
            <p className="leading-relaxed">
              Ми залишаємо за собою право оновлювати цю політику конфіденційності. Всі зміни будуть опубліковані на цій сторінці.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              9. Контактна інформація
            </h2>
            <p className="leading-relaxed">
              Якщо у вас є запитання щодо цієї політики конфіденційності, будь ласка, зв'яжіться з нами:
              <br />
              <br />
              Email: info@techvision.ua
              <br />
              Телефон: +380 (50) 123-45-67
              <br />
              Адреса: вул. Хрещатик, 1, Київ, 01001, Україна
            </p>
          </section>

          <div className="mt-8 pt-6 border-t border-slate-700 text-center text-slate-400">
            <p>Останнє оновлення: Січень 2025</p>
          </div>
        </div>
      </div>
    </div>
  );
}