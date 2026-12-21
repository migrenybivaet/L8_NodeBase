'use strict';

const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '.env'), quiet: true });

const {
  printSystemInfo,
  isFreeMemoryMoreThan,
  runIfAccessAllowed,
} = require('./os');
const { printCurrentMode } = require('./mode');
const { hashPasswords } = require('./bcrypt');
const { runUseCase } = require('./use');
const { runFileSystemDemo } = require('./scripts/fileSystemDemo');

function printPersonalInfo() {
  console.log('=== Данные из .env ===');
  console.log(`Имя: ${process.env.NAME}`);
  console.log(`Фамилия: ${process.env.SURNAME}`);
  console.log(`Группа: ${process.env.GROUP}`);
  console.log(`Номер по списку: ${process.env.LIST_NUMBER}`);
  console.log(`Режим доступа (ACCESS_MODE): ${process.env.ACCESS_MODE}`);
}

async function main() {
  printPersonalInfo();

  console.log('\n=== Режим работы приложения ===');
  printCurrentMode();

  console.log('\n=== Модуль OS ===');
  runIfAccessAllowed(printSystemInfo, process.env.ACCESS_MODE);
  console.log(
    `Свободной памяти больше 4 ГБ: ${isFreeMemoryMoreThan(4) ? 'да' : 'нет'}`
  );

  await runFileSystemDemo();

  console.log('\n=== Модуль bcrypt: 13 паролей ===');
  await hashPasswords();

  await runUseCase();
}

main().catch((error) => {
  console.error('Ошибка выполнения программы:', error);
  process.exitCode = 1;
});
