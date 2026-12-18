# GitHub Pages

Remote origin — git@github.com:armanmesropyan/aetheria-web.git. Ветка публикации не требуется. Vite использует /aetheria-web/. Каждый маршрут имеет свой index.html.

Источник GitHub Actions сохранён в Settings → Pages 18 декабря 2026 года.

После добавления .github/workflows/pages.yml в main каждый push в эту ветку запускает npm ci, lint и build. Ручной запуск доступен через Actions → Publish approved Aetheria site → Run workflow.

Пока approved в src/config.json не равен логическому true, загрузка артефакта и публикация пропускаются. Снять блокировку можно только после [утверждения материалов](release-checklist.md). Уже сам push в main с approved: true опубликует dist при успешной сборке. При ручном запуске также разрешена публикация только из main.

После первого деплоя проверить четыре URL из отчёта с перезагрузкой, HTTPS, robots.txt, sitemap.xml и социальную карточку. Возврат approved к false блокирует будущие публикации, но не удаляет уже размещённую версию.

При смене домена обновить конфигурацию и повторить тесты. robots.txt в подкаталоге не управляет всем доменом github.io. Для поисковой консоли используйте прямой URL sitemap.xml.
