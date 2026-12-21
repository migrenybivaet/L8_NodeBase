'use strict';

const path = require('path');
const fetchData = require('./modules/fetchData');
const sortStringsWithoutSpaces = require('./modules/stringSort');
const {
  PROJECT_ROOT,
  createFolder,
  writeFile,
} = require('./modules/fileSystem');

const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users';
const USERS_DIR = path.join(PROJECT_ROOT, 'users');
const NAMES_FILE = path.join(USERS_DIR, 'names.txt');
const EMAILS_FILE = path.join(USERS_DIR, 'emails.txt');
const LOADING_CHECK_INTERVAL_MS = 20;

async function waitForLoading(state) {
  while (state.isLoading) {
    await new Promise((resolve) => setTimeout(resolve, LOADING_CHECK_INTERVAL_MS));
  }

  return state;
}

async function runUseCase() {
  console.log('\n=== Кастомные модули: use.js ===');

  const state = await waitForLoading(fetchData(USERS_API_URL));

  if (state.error) {
    throw state.error;
  }

  const users = state.data;
  console.log(`Загружено пользователей: ${users.length}`);

  const sortedNames = sortStringsWithoutSpaces(users.map((user) => user.name));
  const sortedEmails = sortedNames.map(
    (name) => users.find((user) => user.name === name).email
  );

  await createFolder(USERS_DIR);
  await writeFile(NAMES_FILE, sortedNames.join('\n'));
  await writeFile(EMAILS_FILE, sortedEmails.join('\n'));

  console.log('Имена пользователей (отсортированы без учёта пробелов):');
  sortedNames.forEach((name) => console.log(`  ${name}`));
  console.log(`Созданы файлы:\n  ${NAMES_FILE}\n  ${EMAILS_FILE}`);
}

if (require.main === module) {
  runUseCase().catch((error) => {
    console.error('Ошибка выполнения use.js:', error);
    process.exitCode = 1;
  });
}

module.exports = { runUseCase };
