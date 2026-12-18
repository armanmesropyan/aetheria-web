import { usePage } from "./navigation";
import { useText, mail } from "./shared";
import config from "./config.json";
import meta from "./meta.json";
export default function Info() {
  const page = usePage();
  const { ru, l } = useText(),
    support = page === "support";
  const items = support
    ? [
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
      ]
    : page === "privacy-policy"
      ? [
          [
            l("Game profile", "Игровой профиль"),
            l(
              "Aetheria is a single-player game for ages 13+. No account or contact details are required to play. Progress, equipment, achievements, settings and lesson history are stored locally so you can continue. There is no game-operated cloud sync.",
              "Aetheria — одиночная игра для аудитории от 13 лет. Для игры не нужны учётная запись и контакты. Прогресс, экипировка, достижения, настройки и история уроков хранятся на устройстве для продолжения игры. Облачной синхронизации в игре нет.",
            ),
          ],
          [
            l("Connections and permissions", "Сеть и разрешения"),
            l(
              "No gameplay network requests were found in the reviewed scripts. Android build 1.0.0 (1) did not request internet, advertising ID, camera, microphone, contacts, location or external storage access. Vibration provides feedback and can be disabled. AndroidX restricts an internal receiver to signed components.",
              "В проверенных игровых скриптах сетевые запросы не найдены. Сборка Android 1.0.0 (1) не запрашивала доступ к интернету, рекламному идентификатору, камере, микрофону, контактам, геолокации и внешнему хранилищу. Виброотклик можно отключить. AndroidX ограничивает доступ к внутреннему приёмнику по подписи.",
            ),
          ],
          [
            l("Engine and stores", "Движок и магазины"),
            l(
              "The game uses Unity. Engine diagnostics are disabled in the reviewed configuration. The audit found no active gameplay analytics, advertising or in-app purchase integration. Final device traffic and iOS diagnostics remain under review. Device providers may handle diagnostics and backups under your settings. The store processes the one-time purchase under its own policy.",
              "Игра использует Unity. В проверенной конфигурации диагностика движка отключена. Аудит не выявил активной игровой аналитики, рекламы или встроенных покупок. Трафик на устройствах и диагностика iOS ещё проверяются. Платформы могут обрабатывать диагностику и резервные копии согласно вашим настройкам. Разовую оплату обрабатывает магазин по своей политике.",
            ),
          ],
          [
            l("Website", "Сайт"),
            l(
              "This site saves only your language choice in local storage. Clear site data to reset it. We use no marketing cookies or analytics. GitHub Pages processes web requests and logs IP addresses for security.",
              "Сайт сохраняет в локальном хранилище только выбор языка. Сбросить его можно очисткой данных сайта. Маркетинговые cookie и аналитика не используются. GitHub Pages обрабатывает веб-запросы и регистрирует IP-адреса для безопасности.",
            ),
          ],
          [
            l("Email and retention", "Письма и хранение"),
            l(
              "Support receives your address, message and attachments through Gmail to answer questions and investigate faults. We retain correspondence for 90 days after closing a request, then delete it. Provider backup cycles may differ. Leave out passwords, payment details and unrelated personal data.",
              "Поддержка получает через Gmail ваш адрес, сообщение и вложения, чтобы ответить и разобраться в сбое. Переписка хранится 90 дней после закрытия обращения, затем удаляется. Сроки резервного копирования у провайдера могут отличаться. Не присылайте пароли, платёжные и лишние личные данные.",
            ),
          ],
          [
            l("Deletion and requests", "Удаление и обращения"),
            l(
              "Local saves remain until removed. Clearing app storage or deleting the app may permanently erase progress. Manage device backups separately. Email us for access, correction or deletion of correspondence, to exercise applicable rights or to flag data sent by a child under 13. We may verify your request. We will post changes and their effective date here.",
              "Сохранения остаются до удаления. Очистка данных или удаление приложения могут безвозвратно стереть прогресс. Копии устройства управляются отдельно. Для доступа к переписке, исправления, удаления, реализации других применимых прав или сообщения о данных ребёнка младше 13 лет напишите нам. Может потребоваться проверка запроса. Изменения и дату их вступления в силу разместим здесь.",
            ),
          ],
        ]
      : [
          [
            l("Access and payment", "Доступ и оплата"),
            l(
              "Aetheria is intended for players aged 13 and over. Follow regional store ratings and obtain guardian consent where required. The store handles the one-time download charge and refund requests. There are no ads or in-app purchases.",
              "Aetheria рассчитана на игроков от 13 лет. Соблюдайте региональные ограничения магазина и при необходимости получите согласие законного представителя. Магазин принимает разовую оплату и запросы на возврат. Рекламы и встроенных покупок нет.",
            ),
          ],
          [
            l("Personal licence", "Личная лицензия"),
            l(
              "Subject to the applicable store licence, you may install and play on supported devices linked to your purchase for personal, non-commercial use. Apple’s standard EULA applies to App Store downloads unless a custom licence is provided. Google Play terms apply to downloads from Google Play.",
              "В рамках лицензии магазина игру можно установить на поддерживаемые устройства, связанные с покупкой, для личного некоммерческого использования. В App Store действует стандартная лицензия Apple, если не предоставлена индивидуальная. Для загрузок из Google Play действуют условия Google Play.",
            ),
          ],
          [
            l("Ownership and use", "Права и использование"),
            l(
              "Software, artwork, music and marks belong to their respective rights holders. Do not redistribute, resell, bypass protections or reuse content commercially except as permitted by law or licence. Send support only material you may share.",
              "Права на код, изображения, музыку и знаки принадлежат их правообладателям. Не распространяйте и не перепродавайте игру, не обходите защиту и не используйте контент коммерчески, кроме случаев, разрешённых законом или лицензией. Передавайте поддержке только материалы, которыми вправе делиться.",
            ),
          ],
          [
            l("Items and saves", "Ресурсы и сохранения"),
            l(
              "Crystals, equipment and rewards are for gameplay only. They cannot be redeemed for money. Progress is local. Deleting game data or switching devices can cause permanent loss. Restoring a purchase does not restore your profile.",
              "Кристаллы, вещи и награды предназначены для игры и не обмениваются на деньги. Прогресс хранится локально. Удаление данных или смена устройства могут привести к его утрате. Восстановление покупки не возвращает профиль.",
            ),
          ],
          [
            l("Updates and support", "Обновления и поддержка"),
            l(
              "Updates may change balance, requirements and compatibility. Support and updates may end. We will post material changes here. Keep device backups where available.",
              "Обновления могут менять баланс, требования и совместимость. Поддержка и выпуск обновлений могут прекратиться. О существенных изменениях сообщим здесь. По возможности сохраняйте резервные копии устройства.",
            ),
          ],
          [
            l(
              "Liability and governing law",
              "Ответственность и применимое право",
            ),
            l(
              "Where permitted by law, liability excludes indirect losses and loss caused by deleting local data. Mandatory consumer protections remain in force. Governing jurisdiction is pending confirmation.",
              "В пределах, разрешённых законом, исключается ответственность за косвенные убытки и потери из-за удаления локальных данных. Обязательные права потребителей сохраняются. Юрисдикция ожидает подтверждения.",
            ),
          ],
        ];
  return (
    <main className="info">
      <h1>{meta[page][+ru]}</h1>
      {!support && !config.approved && (
        <p className="text-amber-200">
          {l(
            "Draft for review. Developer identity, jurisdiction and effective date await confirmation.",
            "Проект для проверки. Имя разработчика, юрисдикция и дата вступления в силу ожидают подтверждения.",
          )}
        </p>
      )}
      {support && (
        <>
          <p>Aetheria · {config.gameVersion} · Android / iOS</p>
          <a
            className="cta"
            href={mail + "?subject=Aetheria%20" + config.gameVersion}
          >
            {l("Email support", "Написать")}
          </a>
        </>
      )}
      <p>
        <a href={mail}>{config.supportEmail}</a>
      </p>
      {items.map(([q, a], i) =>
        support ? (
          <details key={i} open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ) : (
          <section key={i}>
            <h2>{q}</h2>
            <p>{a}</p>
          </section>
        ),
      )}
      {page === "terms-of-use" && (
        <p>
          <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
            Apple
          </a>{" "}
          ·{" "}
          <a href="https://play.google.com/intl/en_us/about/play-terms/">
            Google Play
          </a>
        </p>
      )}
    </main>
  );
}
