import { mail, released, useText } from "./shared";
import config from "./config.json";
export default function Support() {
  const { l } = useText();
  const items = !released
    ? [
        [
          l("When will Aetheria be available?", "Когда выйдет Aetheria?"),
          l(
            "We haven’t announced a release date yet. Aetheria will be free to download and play. Official links will appear here at launch.",
            "Дату выхода пока не объявили. Игра будет бесплатной. Официальные ссылки на скачивание появятся здесь в день выхода.",
          ),
        ],
        [
          l(
            "Which devices and languages are planned?",
            "На каких устройствах и языках выйдет игра?",
          ),
          l(
            "We’re preparing Aetheria for Android phones and tablets, iPhone and iPad, in English and Russian. The store listings will show compatibility for each device.",
            "Готовим игру для смартфонов и планшетов на Android, а также для iPhone и iPad. В игре будут русский и английский языки. Проверить совместимость конкретной модели можно будет в магазине.",
          ),
        ],
        [
          l(
            "Will I need an internet connection?",
            "Для игры понадобится интернет?",
          ),
          l(
            "You’ll need a connection to download the game and updates. The campaign will work offline without an account.",
            "Интернет понадобится для загрузки игры и обновлений. Кампанию можно будет пройти без сети и регистрации.",
          ),
        ],
        [
          l(
            "How can I ask about privacy or delete my emails?",
            "Как задать вопрос о данных или удалить переписку?",
          ),
          l(
            "Email support with your question. To request deletion of correspondence and attachments, write from the original address and include the approximate date. Please don’t send passwords or payment details.",
            "Напишите свой вопрос в поддержку. Чтобы удалить переписку и вложения, напишите с исходного адреса и укажите примерную дату обращения. Не присылайте пароли или платёжные данные.",
          ),
        ],
      ]
    : [
        [
          l("How do I report a bug?", "Как сообщить об ошибке?"),
          l(
            "Include your game version, device model and OS version. Describe what went wrong, what you expected and the steps to reproduce it. Attach a screenshot if useful. Remove private details first. Never send passwords or payment information.",
            "Укажите версию игры, модель устройства и версию ОС. Опишите проблему, ожидаемый результат и шаги для повторения. При необходимости приложите снимок экрана, скрыв личные данные. Не отправляйте пароли и платёжные сведения.",
          ),
        ],
        [
          l("Where is my save?", "Где моё сохранение?"),
          l(
            "Your profile stays on this device. There is no in-game cloud recovery. Avoid clearing storage or removing the app. Check device backups before switching phones.",
            "Профиль хранится на устройстве. В игре нет восстановления из облака. Не очищайте данные и не удаляйте игру. Перед сменой телефона проверьте резервные копии устройства.",
          ),
        ],
        [
          l("How do I change languages?", "Как сменить язык?"),
          l(
            "From the main menu open Settings and select English or Russian under Language.",
            "Откройте настройки в главном меню. В пункте «Язык» выберите русский или английский.",
          ),
        ],
        [
          l("Can I repeat a lesson?", "Как повторить урок?"),
          l(
            "Open Settings → Travel guide. Pick a topic and request a replay. Return to the relevant screen with the action available. A plus means automatic hints are enabled.",
            "Откройте «Настройки» → «Обучение». Выберите тему и запросите повтор. Вернитесь на нужный экран, когда действие будет доступно. Плюс означает, что автоподсказки включены.",
          ),
        ],
        [
          l("Can I play offline?", "Можно играть без сети?"),
          l(
            "Yes. Once installed, the campaign works offline. Downloads, updates and support email need a connection.",
            "Да. После установки кампания работает офлайн. Для загрузки, обновлений и отправки письма нужна сеть.",
          ),
        ],
        [
          l("The game freezes or closes", "Игра зависает или закрывается"),
          l(
            "Restart your device, check free space and look for a store update. Try Reduce Effects in Settings. If the issue persists, tell us the level and last action. Avoid reinstalling as this can erase progress.",
            "Перезапустите устройство, проверьте свободное место и обновления в магазине. Включите «Меньше эффектов» в настройках. Если сбой повторится, сообщите уровень и последнее действие. Переустановка может стереть прогресс.",
          ),
        ],

        [
          l("How do I install Aetheria?", "Как установить Aetheria?"),
          l(
            "Follow the link on this site to the store for your device. Check compatibility and available space, then download Aetheria for free.",
            "Перейдите по ссылке с сайта в магазин для вашего устройства. Проверьте совместимость и свободное место, затем бесплатно скачайте Aetheria.",
          ),
        ],
        [
          l(
            "My progress disappeared. What should I do?",
            "Что делать, если прогресс пропал?",
          ),
          l(
            "Stop playing to avoid overwriting local files. Do not uninstall or clear data. Check whether you switched devices or user profiles. Ask your platform provider about available backups before restoring anything. Tell us the last level and when the loss occurred. We have no remote copy and cannot guarantee recovery.",
            "Остановите игру, чтобы не перезаписать файлы. Не удаляйте приложение и не очищайте данные. Проверьте, не сменили ли вы устройство или профиль пользователя. До восстановления уточните у поставщика платформы, какие копии доступны. Сообщите нам последний уровень и время потери. Удалённой копии у нас нет, восстановление не гарантируется.",
          ),
        ],
        [
          l("Which devices are compatible?", "Какие устройства совместимы?"),
          l(
            "The current build targets Android 8.0 or later and iOS or iPadOS 15 or later. These are build settings, not a guarantee for every model. Check the store listing for your phone or tablet before downloading.",
            "Текущая сборка рассчитана на Android от 8.0 и iOS или iPadOS от 15. Это параметры сборки, совместимость со всеми моделями не гарантируется. Перед загрузкой проверьте свой телефон или планшет в карточке магазина.",
          ),
        ],
        [
          l(
            "How do I request deletion of my data?",
            "Как запросить удаление моих данных?",
          ),
          l(
            "Email us from the original address. Use the subject “Aetheria data deletion” and include the approximate date of your message. We may need to verify your request. Removing correspondence does not erase local progress. To remove local data, clear app storage on Android or delete the app on iOS. Manage backups separately.",
            "Напишите с исходного адреса с темой «Удаление данных Aetheria» и укажите примерную дату письма. Нам может потребоваться проверка запроса. Удаление переписки не затрагивает локальный прогресс. Для удаления локальных данных очистите хранилище игры на Android или удалите приложение на iOS. Управляйте резервными копиями отдельно.",
          ),
        ],
      ];
  return (
    <>
      <p>
        {!released
          ? l(
              "Aetheria is still in development and isn’t available to download yet. Contact us with questions about the game, feedback on the site or privacy requests.",
              "Aetheria ещё в разработке. Скачать игру пока нельзя. Напишите нам, если у вас есть вопрос об игре, замечание по сайту или запрос о личных данных.",
            )
          : l(
              "Email us about privacy or technical issues. If you are reporting a bug, include the details below. Please omit passwords, payment details and unrelated personal information.",
              "Напишите нам по вопросам конфиденциальности или при технических проблемах. При сообщении об ошибке укажите сведения из списка ниже. Не присылайте пароли, платёжные и лишние личные данные.",
            )}
      </p>
      <a
        className="cta"
        href={
          mail +
          "?subject=" +
          encodeURIComponent(l("Aetheria support", "Поддержка Aetheria"))
        }
      >
        {l("Email support", "Написать в поддержку")}
      </a>
      <h2>{l("Frequently asked questions", "Частые вопросы")}</h2>
      {items.map(([q, a], i) => (
        <details key={i} open={i === 0}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      {released && <p>Aetheria · {config.gameVersion} · Android / iOS</p>}
    </>
  );
}
