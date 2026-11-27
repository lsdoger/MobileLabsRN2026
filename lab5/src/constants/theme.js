export const Colors = {
  blue: '#1F4B99',
  blueSoft: '#E6EDF8',
  orange: '#F26A21',
  orangeSoft: '#FDEFE6',
  red: '#E4322B',
  redSoft: '#FDECEC',
  green: '#3BA55C',
  greenSoft: '#E7F5EC',
  yellow: '#E0A800',
  yellowSoft: '#FDF6E0',
  purple: '#7B4FC9',
  purpleSoft: '#F0EAFA',
  background: '#F4F6FA',
  card: '#FFFFFF',
  border: '#DDE3EC',
  text: '#16202E',
  muted: '#667085',
};

export const Student = 'Прудніков О.О., група ІПЗ-24-5';

export const FILE_TYPES = {
  txt: { label: 'Текстовий документ', icon: 'document-text', color: Colors.blue },
  md: { label: 'Markdown', icon: 'logo-markdown', color: Colors.text },
  json: { label: 'JSON', icon: 'code-slash', color: Colors.orange },
  jpg: { label: 'Зображення JPEG', icon: 'image', color: Colors.purple },
  jpeg: { label: 'Зображення JPEG', icon: 'image', color: Colors.purple },
  png: { label: 'Зображення PNG', icon: 'image', color: Colors.purple },
  pdf: { label: 'Документ PDF', icon: 'document', color: Colors.red },
  zip: { label: 'Архів ZIP', icon: 'archive', color: Colors.yellow },
};

export const UNKNOWN_TYPE = { label: 'Файл', icon: 'document-outline', color: Colors.muted };

export const FOLDER_TYPE = { label: 'Папка', icon: 'folder', color: Colors.yellow };
