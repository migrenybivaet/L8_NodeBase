'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const fileSystem = require('../modules/fileSystem');

const DEMO_ROOT = path.join(os.tmpdir(), 'l8-nodebase-fs-demo');
const SYNC_DIR = path.join(DEMO_ROOT, 'sync');
const ASYNC_DIR = path.join(DEMO_ROOT, 'async');

function prepareSandboxSync(rootDir) {
  fileSystem.createFolderSync(path.join(rootDir, 'node_modules'));
  fileSystem.writeFileSync(path.join(rootDir, 'node_modules', 'lib.js'), 'service');
  fileSystem.createFolderSync(path.join(rootDir, '.git'));
  fileSystem.writeFileSync(path.join(rootDir, '.git', 'HEAD'), 'ref: refs/heads/main');
  fileSystem.createFolderSync(path.join(rootDir, 'temp'));
  fileSystem.writeFileSync(path.join(rootDir, 'temp', 'data.txt'), 'data');
  fileSystem.writeFileSync(path.join(rootDir, 'delete-me.txt'), 'data');
}

async function prepareSandbox(rootDir) {
  await fileSystem.createFolder(path.join(rootDir, 'node_modules'));
  await fileSystem.writeFile(path.join(rootDir, 'node_modules', 'lib.js'), 'service');
  await fileSystem.createFolder(path.join(rootDir, '.git'));
  await fileSystem.writeFile(path.join(rootDir, '.git', 'HEAD'), 'ref: refs/heads/main');
  await fileSystem.createFolder(path.join(rootDir, 'temp'));
  await fileSystem.writeFile(path.join(rootDir, 'temp', 'data.txt'), 'data');
  await fileSystem.writeFile(path.join(rootDir, 'delete-me.txt'), 'data');
}

function printProjectFiles(title, files) {
  console.log(title);
  files.forEach((file) => console.log(`  ${file}`));
}

function runSyncDemo() {
  console.log('\n--- Файловая система: синхронный вариант ---');

  fileSystem.createFolderSync(SYNC_DIR);

  const textFile = path.join(SYNC_DIR, 'note.txt');
  fileSystem.writeFileSync(textFile, 'Hello 123 World! ABC');
  console.log('Запись:', JSON.stringify(fileSystem.readFileSync(textFile)));

  fileSystem.updateFileSync(textFile, 'Updated 2026 Text ABC 99');
  console.log('Изменение (полная перезапись):', JSON.stringify(fileSystem.readFileSync(textFile)));

  const copyFile = path.join(SYNC_DIR, 'note.copy.txt');
  fileSystem.copyFileSync(textFile, copyFile);
  console.log('Копия файла:', JSON.stringify(fileSystem.readFileSync(copyFile)));

  const cleanedContent = fileSystem.removeNoiseSync(textFile);
  console.log('Без цифр и заглавных букв:', JSON.stringify(cleanedContent));

  fileSystem.clearFileSync(textFile);
  console.log('Удаление информации из файла:', JSON.stringify(fileSystem.readFileSync(textFile)));

  const sandbox = path.join(SYNC_DIR, 'clean-sandbox');
  prepareSandboxSync(sandbox);
  fileSystem.deleteProjectContentSync(sandbox);
  const isServiceKept =
    fs.existsSync(path.join(sandbox, 'node_modules')) && fs.existsSync(path.join(sandbox, '.git'));
  console.log(
    'Удаление всего содержимого, кроме служебного: служебные сохранены —',
    isServiceKept,
    ', осталось файлов —',
    fileSystem.listProjectFilesSync(sandbox).length
  );
  fileSystem.deleteFolderSync(sandbox);

  printProjectFiles(
    'Пути ко всем файлам проекта (кроме служебных):',
    fileSystem.listProjectFilesSync()
  );
}

async function runAsyncDemo() {
  console.log('\n--- Файловая система: асинхронный вариант ---');

  await fileSystem.createFolder(ASYNC_DIR);

  const textFile = path.join(ASYNC_DIR, 'note.txt');
  await fileSystem.writeFile(textFile, 'Hello 123 World! ABC');
  console.log('Запись:', JSON.stringify(await fileSystem.readFile(textFile)));

  await fileSystem.updateFile(textFile, 'Updated 2026 Text ABC 99');
  console.log('Изменение (полная перезапись):', JSON.stringify(await fileSystem.readFile(textFile)));

  const copyFile = path.join(ASYNC_DIR, 'note.copy.txt');
  await fileSystem.copyFile(textFile, copyFile);
  console.log('Копия файла:', JSON.stringify(await fileSystem.readFile(copyFile)));

  const cleanedContent = await fileSystem.removeNoise(textFile);
  console.log('Без цифр и заглавных букв:', JSON.stringify(cleanedContent));

  await fileSystem.clearFile(textFile);
  console.log('Удаление информации из файла:', JSON.stringify(await fileSystem.readFile(textFile)));

  const sandbox = path.join(ASYNC_DIR, 'clean-sandbox');
  await prepareSandbox(sandbox);
  await fileSystem.deleteProjectContent(sandbox);
  const isServiceKept =
    fs.existsSync(path.join(sandbox, 'node_modules')) && fs.existsSync(path.join(sandbox, '.git'));
  console.log(
    'Удаление всего содержимого, кроме служебного: служебные сохранены —',
    isServiceKept,
    ', осталось файлов —',
    (await fileSystem.listProjectFiles(sandbox)).length
  );
  await fileSystem.deleteFolder(sandbox);

  printProjectFiles(
    'Пути ко всем файлам проекта (кроме служебных):',
    await fileSystem.listProjectFiles()
  );
}

async function runFileSystemDemo() {
  await fileSystem.deleteFolder(DEMO_ROOT);

  try {
    runSyncDemo();
    await runAsyncDemo();
  } finally {
    await fileSystem.deleteFolder(DEMO_ROOT);
  }
}

module.exports = { runFileSystemDemo };
