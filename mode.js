'use strict';

function getCurrentMode() {
  return process.env.MODE || 'development';
}

function printCurrentMode() {
  const mode = getCurrentMode();
  console.log(`Текущий режим работы приложения (MODE): ${mode}`);
  return mode;
}

if (require.main === module) {
  printCurrentMode();
}

module.exports = { getCurrentMode, printCurrentMode };
