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

- В src/config.json укажите действующие googlePlayUrl и appStoreUrl и измените releaseStatus на released после выхода. Пустая ссылка сохраняет пометку «Скоро». Там же заданы gameVersion, supportEmail и siteUrl.
- Исправьте оба языка в src/Info.tsx и src/meta.json, внесите утверждённые реквизиты, дату, юрисдикцию и сведения о правообладателе в подвал src/main.tsx. Только после [проверки](docs/legal-audit.md) установите approved в true.
- Готовая графика хранится в public. Для обновления из соседнего проекта проверьте пути и сетки в scripts/art.mjs, выполните npm run art и проверьте [реестр](docs/assets-inventory.md). Для нового снимка обновите также groups и captions в src/Showcase.tsx. Сборка не требует Unity.
- После утверждения трейлера добавьте оптимизированные EN/RU MP4 и постер в public. В Intro и секцию просмотра в src/Home.tsx добавьте ссылку и video с controls, playsInline, preload="none" только для доступного файла. Запись обучения хранится отдельно.
- Каждый push в main запускает [проверки и сборку](docs/deployment.md). Публикация на GitHub Pages выполняется автоматически только при approved: true.
