export const Colors = {
  blue: '#1F4B99',
  blueSoft: '#E6EDF8',
  orange: '#F26A21',
  orangeSoft: '#FDEFE6',
  red: '#E4322B',
  redSoft: '#FDECEC',
  green: '#3BA55C',
  greenSoft: '#E7F5EC',
  yellow: '#F7C600',
  purple: '#7B4FC9',
  purpleSoft: '#F0EAFA',
  background: '#F4F6FA',
  card: '#FFFFFF',
  border: '#DDE3EC',
  text: '#16202E',
  muted: '#667085',
};

export const Student = 'Прудніков О.О., група ІПЗ-24-5';

export const SCORE = {
  tap: 1,
  doubleTap: 2,
  longPress: 15,
  pinch: 10,
  combo: 25,
  flingMin: 5,
  flingMax: 15,
};

export const HOLD_DURATION = 3000;

export const TASK_FILTERS = ['Усі', 'В процесі', 'Виконано'];

export const BADGE_COLORS = {
  'Виконано': { color: Colors.green, background: Colors.greenSoft },
  'В процесі': { color: Colors.orange, background: Colors.orangeSoft },
};

export const GESTURE_HINTS = [
  { icon: 'radio-button-on', color: Colors.blue, title: 'Клік / подвійний клік', points: '+1 / +2' },
  { icon: 'timer-outline', color: Colors.orange, title: 'Утримання 3 секунди', points: '+15' },
  { icon: 'swap-horizontal', color: Colors.green, title: 'Свайп вліво / вправо', points: '+5…15' },
  { icon: 'resize-outline', color: Colors.purple, title: 'Масштаб двома пальцями', points: '+10' },
  { icon: 'layers-outline', color: Colors.red, title: 'Комбо: перетягування + масштаб', points: '+25' },
];
