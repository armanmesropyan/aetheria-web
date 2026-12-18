# Aetheria

Статический сайт игры для Android и iOS. [Отчёт AET-017](docs/aet-017.md) · [Архитектура](docs/architecture.md) · [Релиз](docs/release-checklist.md)

## Локальная работа

Рекомендуется Node.js из .nvmrc и npm. При наличии nvm выполните `nvm use`.

```sh
npm ci
npm run dev
```

Откройте [главную страницу](http://localhost:5173/aetheria-web/). Для проверки production-сборки выполните по очереди следующие команды.

```sh
npm run typecheck
npm run lint
npm run build
npm run check:browser
npm run preview
```

Браузерный тест требует установленный Chrome и свободный порт 4173. Он обновляет docs/screens. Preview открывает [сборку](http://localhost:4173/aetheria-web/). Команда npm run format форматирует src.

## Обновления

- В src/config.json укажите действующие googlePlayUrl и appStoreUrl и измените releaseStatus на released после выхода. Пустая ссылка сохраняет пометку «Скоро». При статусе released и хотя бы одной ссылке магазина дорелизные вопросы заменяются инструкциями для игроков. Aetheria распространяется бесплатно, без рекламы, подписок и встроенных покупок. Флаг approved отвечает только за публикацию сайта. Там же заданы gameVersion, supportEmail и siteUrl.
- Тексты EN/RU хранятся попарно в src/legal/privacy.ts и terms.ts, FAQ в src/Support.tsx, метаданные в src/meta.json. Для согласованной редакции обновите legal в src/config.json, укажите effectiveDate и updated в формате YYYY-MM-DD. Сверьте юрисдикцию в terms.ts и shared.ts каталога src/legal. Установите approved в true только после [проверки](docs/legal-audit.md) и разрешения владельца. При следующей сборке исчезнет отметка проекта, документы попадут в sitemap. [Отчёт AET-017.1](docs/aet-017.1.md).
- Готовая графика хранится в public. Для обновления из соседнего проекта проверьте пути и сетки в scripts/art.mjs, выполните npm run art и проверьте [реестр](docs/assets-inventory.md). Для нового снимка обновите также groups и captions в src/Showcase.tsx. Сборка не требует Unity.
- После утверждения трейлера добавьте оптимизированные EN/RU MP4 и постер в public. В Intro и секцию просмотра в src/Home.tsx добавьте ссылку и video с controls, playsInline, preload="none" только для доступного файла. Запись обучения хранится отдельно.
- Каждый push в main запускает [проверки и сборку](docs/deployment.md). Публикация на GitHub Pages выполняется автоматически только при approved: true.
