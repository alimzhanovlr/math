# Математика 5

React Native + Expo қосымшасы: 5-сыныпқа арналған математиканы қазақ тілінде оқуға арналған мобильдік app.

## Құрылымы

- `app/` — Expo Router экрандары (tabs, topic, quiz).
- `components/` — `MathText` (KaTeX WebView), `TopicCard`, `QuizOption`, `ExplanationCard`.
- `content/topics.ts` — 3 тақырып: Натурал сандар, Жай бөлшектер, Ондық бөлшектер.
- `hooks/useProgress.ts` — AsyncStorage-та прогресс сақтау.
- `i18n/kk.ts` — UI жолдары.

## Іске қосу

```bash
npm install
npx expo start
```

QR-кодты iPhone-дегі **Expo Go** қосымшасымен сканерлеңіз.
