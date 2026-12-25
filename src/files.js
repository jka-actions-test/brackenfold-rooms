import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';

const FOLDER = resolve(import.meta.dirname, '..', 'files');

// Room guides are plain text files, one per room type.
export function openFile(name) {
  const filePath = resolve(FOLDER, name);
  if (filePath !== FOLDER && !filePath.startsWith(FOLDER + sep)) {
    throw new Error('Invalid file path');
  }
  return readFile(filePath, 'utf8');
}
