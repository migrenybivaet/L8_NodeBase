'use strict';

const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const SERVICE_ENTRIES = new Set(['node_modules', '.git', '.gitignore']);
const TEXT_ENCODING = 'utf8';

function isServiceEntry(entryName) {
  return SERVICE_ENTRIES.has(entryName);
}

function writeFileSync(filePath, data) {
  fs.writeFileSync(filePath, data, TEXT_ENCODING);
  return filePath;
}

function readFileSync(filePath) {
  return fs.readFileSync(filePath, TEXT_ENCODING);
}

function updateFileSync(filePath, data) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Файл не найден: ${filePath}`);
  }

  fs.writeFileSync(filePath, data, TEXT_ENCODING);
  return filePath;
}

function clearFileSync(filePath) {
  fs.writeFileSync(filePath, '', TEXT_ENCODING);
  return filePath;
}

function removeNoiseSync(filePath) {
  const content = readFileSync(filePath);
  const cleanedContent = content.replace(/\d/g, '').toLowerCase();

  fs.writeFileSync(filePath, cleanedContent, TEXT_ENCODING);
  return cleanedContent;
}

function copyFileSync(sourcePath, destinationPath) {
  fs.copyFileSync(sourcePath, destinationPath);
  return destinationPath;
}

function createFolderSync(folderPath) {
  fs.mkdirSync(folderPath, { recursive: true });
  return folderPath;
}

function deleteFolderSync(folderPath) {
  fs.rmSync(folderPath, { recursive: true, force: true });
}

function collectFilesSync(dirPath, rootDir, files) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    if (isServiceEntry(entry.name)) {
      continue;
    }

    const entryPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      collectFilesSync(entryPath, rootDir, files);
    } else if (entry.isFile()) {
      files.push(path.relative(rootDir, entryPath));
    }
  }

  return files;
}

function listProjectFilesSync(rootDir = PROJECT_ROOT) {
  return collectFilesSync(rootDir, rootDir, []);
}

function deleteProjectContentSync(rootDir = PROJECT_ROOT) {
  const entries = fs.readdirSync(rootDir, { withFileTypes: true });

  for (const entry of entries) {
    if (isServiceEntry(entry.name)) {
      continue;
    }

    fs.rmSync(path.join(rootDir, entry.name), { recursive: true, force: true });
  }
}

async function writeFile(filePath, data) {
  await fsp.writeFile(filePath, data, TEXT_ENCODING);
  return filePath;
}

async function readFile(filePath) {
  return fsp.readFile(filePath, TEXT_ENCODING);
}

async function updateFile(filePath, data) {
  await fsp.access(filePath);
  await fsp.writeFile(filePath, data, TEXT_ENCODING);
  return filePath;
}

async function clearFile(filePath) {
  await fsp.writeFile(filePath, '', TEXT_ENCODING);
  return filePath;
}

async function removeNoise(filePath) {
  const content = await readFile(filePath);
  const cleanedContent = content.replace(/\d/g, '').toLowerCase();

  await fsp.writeFile(filePath, cleanedContent, TEXT_ENCODING);
  return cleanedContent;
}

async function copyFile(sourcePath, destinationPath) {
  await fsp.copyFile(sourcePath, destinationPath);
  return destinationPath;
}

async function createFolder(folderPath) {
  await fsp.mkdir(folderPath, { recursive: true });
  return folderPath;
}

async function deleteFolder(folderPath) {
  await fsp.rm(folderPath, { recursive: true, force: true });
}

async function collectFiles(dirPath, rootDir, files) {
  const entries = await fsp.readdir(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    if (isServiceEntry(entry.name)) {
      continue;
    }

    const entryPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      await collectFiles(entryPath, rootDir, files);
    } else if (entry.isFile()) {
      files.push(path.relative(rootDir, entryPath));
    }
  }

  return files;
}

async function listProjectFiles(rootDir = PROJECT_ROOT) {
  return collectFiles(rootDir, rootDir, []);
}

async function deleteProjectContent(rootDir = PROJECT_ROOT) {
  const entries = await fsp.readdir(rootDir, { withFileTypes: true });

  for (const entry of entries) {
    if (isServiceEntry(entry.name)) {
      continue;
    }

    await fsp.rm(path.join(rootDir, entry.name), { recursive: true, force: true });
  }
}

module.exports = {
  PROJECT_ROOT,
  writeFileSync,
  readFileSync,
  updateFileSync,
  clearFileSync,
  removeNoiseSync,
  copyFileSync,
  createFolderSync,
  deleteFolderSync,
  listProjectFilesSync,
  deleteProjectContentSync,
  writeFile,
  readFile,
  updateFile,
  clearFile,
  removeNoise,
  copyFile,
  createFolder,
  deleteFolder,
  listProjectFiles,
  deleteProjectContent,
};
