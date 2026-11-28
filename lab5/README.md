# Лабораторна робота №5

**Тема:** Робота з файловою системою в React Native з використанням бібліотеки expo-file-system.

**Виконав:** Прудніков О.О., група ІПЗ-24-5

## Опис проєкту

Мобільний застосунок «Файловий менеджер» на React Native (Expo SDK 58, Expo Router). Працює з локальною файловою системою застосунку через новий об'єктний API `expo-file-system` (класи `Paths`, `Directory`, `File`), а не через `expo-file-system/legacy`. На головному екрані показано статистику пам'яті пристрою та вміст поточної папки; файли й папки можна створювати, відкривати, редагувати, видаляти та переглядати їхні атрибути.

| Що реалізовано | Де |
|---|---|
| Статистика пам'яті: загальний, зайнятий і вільний обсяг (`Paths.totalDiskSpace`, `Paths.availableDiskSpace`) зі смугою заповнення | `src/components/storage-card.jsx`, `src/utils/fs.js` |
| Перемикання кореня: «Документи» (`Paths.document`) та «Кеш» (`Paths.cache`) | `src/app/index.jsx`, `src/utils/fs.js` |
| Поточний шлях у вигляді breadcrumb, перехід на будь-який рівень і кнопка «вгору» | `src/components/breadcrumb.jsx` |
| Вміст директорії у `FlatList`: спочатку папки, потім файли; розмір, кількість елементів, дата зміни | `src/app/index.jsx`, `src/components/file-row.jsx` |
| Візуальне відокремлення папок (жовтий фон, стрілка переходу) від файлів (іконка за типом) | `src/components/file-row.jsx`, `src/constants/theme.js` |
| Створення папки та `.txt`-файлу з початковим вмістом у модальному вікні, перевірка назви | `src/app/create.jsx`, `src/utils/fs.js` |
| Перегляд вмісту `.txt`, режим редагування та збереження змін | `src/app/file.jsx` |
| Видалення файлу або папки з підтвердженням через `Alert.alert()` | `src/app/index.jsx` |
| Детальна інформація: назва, тип за розширенням, MIME, розмір, дата зміни та створення, шлях | `src/app/info.jsx` |
| Оновлення списку при поверненні на екран (`useFocusEffect`) | `src/app/index.jsx` |
| Демонстраційні файли при першому запуску | `src/utils/fs.js` (`seedDocuments`) |
| Safe areas: `SafeAreaProvider` у корені, `useSafeAreaInsets` у хедері та списках | `src/app/_layout.jsx`, `src/components/app-header.jsx` |

### Структура проєкту

```text
src/
├── app/
│   ├── _layout.jsx          Stack + AppHeader + SafeAreaProvider
│   ├── index.jsx            / - статистика пам'яті та файловий менеджер
│   ├── create.jsx           /create - модальне вікно створення папки або .txt
│   ├── file.jsx             /file - перегляд і редагування текстового файлу
│   └── info.jsx             /info - детальна інформація про файл або папку
├── components/
│   ├── app-header.jsx       власний хедер
│   ├── breadcrumb.jsx       поточний шлях і кнопка «вгору»
│   ├── button.jsx           кнопка з іконкою
│   ├── chips.jsx            перемикач «Документи / Кеш»
│   ├── file-row.jsx         рядок файлу або папки
│   └── storage-card.jsx     картка пам'яті пристрою
├── constants/
│   └── theme.js             кольори та типи файлів за розширенням
└── utils/
    └── fs.js                усі операції з expo-file-system
```

## Інструкція із запуску

```bash
git clone <посилання на репозиторій>
cd MobileLabsRN2026/lab5
npm install
npx expo start
```

- `a` - емулятор Android, QR-код - телефон в Expo Go, `i` - симулятор iOS;
- `npx expo start --clear` - з очищенням кешу, `npx expo start --tunnel` - якщо телефон і ПК в різних мережах;
- нові бібліотеки встановлювати командою `npx expo install <назва_бібліотеки>` (тут - `npx expo install expo-file-system`).

`expo-file-system` не підтримує веб, тому застосунок запускається на Android/iOS (Expo Go або development build).

## Скріншоти

Скріншоти зроблено в Expo Go на емуляторі Android (Pixel, API 37).

| Головний екран | Вкладена папка | Перегляд файлу |
|---|---|---|
| ![](screenshots/01-home.png) | ![](screenshots/02-folder.png) | ![](screenshots/03-file-view.png) |

| Редагування | Після збереження | Інформація про файл |
|---|---|---|
| ![](screenshots/04-file-edit.png) | ![](screenshots/05-file-saved.png) | ![](screenshots/06-info.png) |

| Створення папки | Нова папка у «Звіти» | Підтвердження видалення |
|---|---|---|
| ![](screenshots/07-create-folder.png) | ![](screenshots/08-subfolder.png) | ![](screenshots/09-delete-confirm.png) |

| Після видалення | Коренева папка «Кеш» |
|---|---|
| ![](screenshots/10-after-delete.png) | ![](screenshots/11-cache.png) |

## Висновки та відповіді на контрольні запитання

У роботі створено файловий менеджер на новому API `expo-file-system`, де файли й папки - це об'єкти класів `File` і `Directory`, а шляхи будуються з `Paths.document` та `Paths.cache`. Усі операції з файловою системою зібрано в одному модулі `src/utils/fs.js`, а екрани Expo Router лише викликають його функції. Під час тестування виявилося, що Expo Router декодує параметри маршруту, а URI у Expo Go вже містять `%`-послідовності (`%2540anonymous`), тому URI перед передачею між екранами додатково кодуються (`uriParam`).

**1. Які основні директорії надає бібліотека expo-file-system (зокрема documentDirectory та cacheDirectory) і в чому полягає різниця між ними?**
Бібліотека надає приватні для застосунку директорії: `Paths.document` (у legacy API - `documentDirectory`), `Paths.cache` (`cacheDirectory`) та `Paths.bundle` - теку з ресурсами самого застосунку (тільки читання). `document` призначена для постійних даних користувача: файли зберігаються, доки їх не видалить застосунок або доки його не видалять із пристрою, і на iOS вони потрапляють у резервні копії. `cache` - для тимчасових даних, які можна відновити (завантаження, мініатюри): система може очистити її, коли бракує місця, тому критичні дані там зберігати не можна. В інтерфейсі застосунку обидві директорії доступні через перемикач «Документи / Кеш».

**2. Які базові методи expo-file-system використовуються для читання, запису, створення директорій та видалення файлів і папок?**
У новому API об'єкт створюється конструктором `new File(...)` або `new Directory(...)` зі шляху чи батьківської папки. Читання файлу: `file.text()` (асинхронно) або `file.textSync()`, також `base64()` і `bytes()`. Запис: `file.write(content)` (асинхронно) або `file.writeSync(content)`; перед першим записом файл можна створити через `file.create()`. Створення папки: `directory.create()` або `parent.createDirectory(name)`, файлу - `parent.createFile(name, mimeType)`. Вміст папки: `directory.list()` повертає масив `File | Directory`. Видалення: `file.delete()` і `directory.delete()` (разом із вмістом). Також є `copy`, `move`, `rename` і властивість `exists`. У legacy API цим методам відповідали `readAsStringAsync`, `writeAsStringAsync`, `makeDirectoryAsync`, `readDirectoryAsync` і `deleteAsync`.

**3. Як отримати метадані про об'єкт файлової системи (розмір, дату останньої модифікації) та інформацію про загальний і вільний обсяг пам'яті пристрою?**
Метадані повертає метод `info()`: для `File` - `{ exists, size, modificationTime, creationTime, md5, uri }`, для `Directory` - `{ exists, size, modificationTime, creationTime, files }`, де `files` - список імен усередині. Окремо доступні властивості `file.size`, `file.modificationTime`, `file.type` (MIME), `file.extension`, `file.name`, а для папки - `directory.size`. Обсяг пам'яті пристрою дають статичні властивості `Paths.totalDiskSpace` і `Paths.availableDiskSpace` (у байтах); зайнятий простір обчислюється як їх різниця. У застосунку ці значення форматуються у КБ/МБ/ГБ функцією `formatSize`.
