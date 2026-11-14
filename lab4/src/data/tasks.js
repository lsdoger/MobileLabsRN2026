import { Colors } from '@/constants/theme';

// Прогрес і статус кожного завдання обчислюються зі статистики жестів та рахунку
export function buildTasks(stats, score) {
  const flingRatio = (stats.flingLeftDone ? 0.5 : 0) + (stats.flingRightDone ? 0.5 : 0);

  return [
    {
      id: 't1',
      title: 'Зробити 10 кліків',
      description: 'Натисніть на інтерактивний об’єкт 10 разів (Tap).',
      progressText: `${Math.min(stats.singleTaps, 10)} / 10`,
      ratio: Math.min(stats.singleTaps / 10, 1),
      completed: stats.singleTaps >= 10,
      icon: 'radio-button-on',
      color: Colors.blue,
    },
    {
      id: 't2',
      title: 'Зробити подвійний клік 5 разів',
      description: 'Виконайте 5 подвійних натискань на об’єкт (Double Tap).',
      progressText: `${Math.min(stats.doubleTaps, 5)} / 5`,
      ratio: Math.min(stats.doubleTaps / 5, 1),
      completed: stats.doubleTaps >= 5,
      icon: 'copy-outline',
      color: Colors.purple,
    },
    {
      id: 't3',
      title: 'Утримувати об’єкт 3 секунди',
      description: 'Затисніть палець на об’єкті протягом 3 секунд (Long Press).',
      progressText: stats.longPressDone ? 'Виконано' : '0 / 3 с',
      ratio: stats.longPressDone ? 1 : 0,
      completed: stats.longPressDone,
      icon: 'timer-outline',
      color: Colors.orange,
    },
    {
      id: 't4',
      title: 'Перетягнути об’єкт',
      description: 'Перемістіть об’єкт по ігровій зоні екрана (Pan).',
      progressText: stats.panDone ? 'Виконано' : 'Очікується',
      ratio: stats.panDone ? 1 : 0,
      completed: stats.panDone,
      icon: 'move-outline',
      color: Colors.blue,
    },
    {
      id: 't5',
      title: 'Зробити свайп вправо та вліво',
      description: 'Виконайте швидкий зсув об’єкта в обидва боки (Fling).',
      progressText: `Вліво: ${stats.flingLeftDone ? '✓' : '✗'} · Вправо: ${stats.flingRightDone ? '✓' : '✗'}`,
      ratio: flingRatio,
      completed: stats.flingLeftDone && stats.flingRightDone,
      icon: 'swap-horizontal',
      color: Colors.green,
    },
    {
      id: 't6',
      title: 'Змінити розмір об’єкта',
      description: 'Збільште або зменште об’єкт двома пальцями (Pinch).',
      progressText: stats.pinchDone ? 'Виконано' : 'Очікується',
      ratio: stats.pinchDone ? 1 : 0,
      completed: stats.pinchDone,
      icon: 'resize-outline',
      color: Colors.purple,
    },
    {
      id: 't7',
      title: 'Отримати 100 очок',
      description: 'Накопичте щонайменше 100 очок за допомогою будь-яких жестів.',
      progressText: `${Math.min(score, 100)} / 100`,
      ratio: Math.min(score / 100, 1),
      completed: score >= 100,
      icon: 'trophy-outline',
      color: Colors.yellow,
    },
    {
      id: 't8',
      title: 'Комбо: перетягування + масштабування',
      description: 'Власне завдання: одночасно переміщуйте та масштабуйте об’єкт двома пальцями (Pan + Pinch).',
      progressText: stats.comboDone ? 'Виконано' : 'Очікується',
      ratio: stats.comboDone ? 1 : 0,
      completed: stats.comboDone,
      icon: 'layers-outline',
      color: Colors.red,
    },
  ];
}
