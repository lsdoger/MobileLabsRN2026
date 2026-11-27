import { Directory, File, Paths } from 'expo-file-system';

import { FILE_TYPES, FOLDER_TYPE, UNKNOWN_TYPE } from '@/constants/theme';

export const ROOTS = {
  document: { label: 'Документи', get dir() { return Paths.document; } },
  cache: { label: 'Кеш', get dir() { return Paths.cache; } },
};

const UNITS = ['Б', 'КБ', 'МБ', 'ГБ', 'ТБ'];

export function formatSize(bytes) {
  if (bytes == null || Number.isNaN(bytes)) return '—';
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < UNITS.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toFixed(unit === 0 ? 0 : 1)} ${UNITS[unit]}`;
}

export function formatDate(ms) {
  if (!ms) return '—';
  return new Date(ms).toLocaleString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getExtension(name) {
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(dot + 1).toLowerCase() : '';
}

export function getFileType(name) {
  const ext = getExtension(name);
  return FILE_TYPES[ext] ?? { ...UNKNOWN_TYPE, label: ext ? `Файл .${ext}` : UNKNOWN_TYPE.label };
}

export function isTextFile(name) {
  return getExtension(name) === 'txt';
}

export function getStorageStats() {
  const total = Paths.totalDiskSpace;
  const free = Paths.availableDiskSpace;
  const used = Math.max(total - free, 0);
  return { total, free, used, usedPercent: total ? used / total : 0 };
}

export function listDirectory(uri) {
  const dir = new Directory(uri);
  return dir
    .list()
    .map((item) => {
      const isDirectory = item instanceof Directory;
      const info = item.info();
      return {
        uri: item.uri,
        name: item.name,
        isDirectory,
        size: isDirectory ? null : info.size,
        modificationTime: info.modificationTime,
        count: isDirectory ? (info.files?.length ?? 0) : null,
        type: isDirectory ? FOLDER_TYPE : getFileType(item.name),
      };
    })
    .sort((a, b) => {
      if (a.isDirectory !== b.isDirectory) return a.isDirectory ? -1 : 1;
      return a.name.localeCompare(b.name, 'uk');
    });
}

export function buildBreadcrumb(rootUri, currentUri, rootLabel) {
  const root = trimSlash(rootUri);
  const relative = trimSlash(currentUri).slice(root.length).split('/').filter(Boolean);
  const crumbs = [{ label: rootLabel, uri: rootUri }];
  let acc = root;
  for (const segment of relative) {
    acc = `${acc}/${segment}`;
    crumbs.push({ label: decodeURIComponent(segment), uri: `${acc}/` });
  }
  return crumbs;
}

export function isSameDir(a, b) {
  return trimSlash(a) === trimSlash(b);
}

function trimSlash(uri) {
  return uri.replace(/\/+$/, '');
}

export function parentUri(uri) {
  return new Directory(uri).parentDirectory.uri;
}

export function validateName(name) {
  const trimmed = name.trim();
  if (!trimmed) return 'Введіть назву';
  if (/[\\/:*?"<>|]/.test(trimmed)) return 'Назва не може містити символи \\ / : * ? " < > |';
  if (trimmed === '.' || trimmed === '..') return 'Недопустима назва';
  return null;
}

export function createFolder(parent, name) {
  const dir = new Directory(parent, name.trim());
  if (dir.exists) throw new Error(`Папка «${dir.name}» вже існує`);
  dir.create();
  return dir;
}

export function createTextFile(parent, name, content) {
  let fileName = name.trim();
  if (getExtension(fileName) !== 'txt') fileName += '.txt';
  const file = new File(parent, fileName);
  if (file.exists) throw new Error(`Файл «${file.name}» вже існує`);
  file.create();
  file.writeSync(content);
  return file;
}

export function readTextFile(uri) {
  return new File(uri).text();
}

export function writeTextFile(uri, content) {
  new File(uri).writeSync(content);
}

export function deleteEntry(uri, isDirectory) {
  const entry = isDirectory ? new Directory(uri) : new File(uri);
  entry.delete();
}

export function getEntryInfo(uri, isDirectory) {
  if (isDirectory) {
    const dir = new Directory(uri);
    const info = dir.info();
    return {
      name: dir.name,
      uri: dir.uri,
      type: FOLDER_TYPE.label,
      extension: '—',
      size: dir.size ?? info.size,
      modificationTime: info.modificationTime,
      creationTime: info.creationTime,
      count: info.files?.length ?? 0,
    };
  }
  const file = new File(uri);
  const info = file.info();
  return {
    name: file.name,
    uri: file.uri,
    type: getFileType(file.name).label,
    extension: file.extension || '—',
    size: info.size,
    modificationTime: info.modificationTime,
    creationTime: info.creationTime,
    mimeType: file.type || '—',
  };
}

export function seedDocuments() {
  const root = Paths.document;
  if (root.list().length > 0) return;
  const notes = new Directory(root, 'Нотатки');
  notes.create();
  createTextFile(notes, 'список покупок', 'Хліб\nМолоко\nЯблука\nКава');
  createTextFile(root, 'привіт', 'Це файловий менеджер на expo-file-system.\nВідкрийте файл, щоб змінити текст.');
  new Directory(root, 'Звіти').create();
}

// Expo Router один раз декодує параметри маршруту, а URI файлів уже містять %-послідовності
// (наприклад, %2540anonymous у Expo Go). Тому URI додатково кодуємо перед передачею.
export function uriParam(uri) {
  return encodeURIComponent(uri);
}
