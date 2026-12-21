'use strict';

const bcrypt = require('bcrypt');

const SALT_ROUNDS = 10;
const PASSWORDS = Array.from({ length: 13 }, (_, index) => `password-${index + 1}`);

async function hashPasswords() {
  const totalStartedAt = performance.now();

  const results = await Promise.all(
    PASSWORDS.map(async (password, index) => {
      const startedAt = performance.now();
      const hash = await bcrypt.hash(password, SALT_ROUNDS);
      const elapsedMs = performance.now() - startedAt;

      console.log(
        `Пароль #${index + 1}: ${elapsedMs.toFixed(2)} мс (hash: ${hash.slice(0, 29)}...)`
      );

      return { index, elapsedMs, hash };
    })
  );

  const totalMs = performance.now() - totalStartedAt;
  console.log(`Всего зашифровано ${PASSWORDS.length} паролей за ${totalMs.toFixed(2)} мс`);
  console.log(
    'Вывод: bcrypt считает хеши в пуле потоков libuv (по умолчанию 4 потока), ' +
      'поэтому параллельно выполняется только 4 хеша, а остальные ждут очереди. ' +
      'Из-за этого время следующих паролей больше и растёт ступенями примерно по 4 штуки. ' +
      'Ещё значения зависят от процессора и генерации соли.'
  );

  return results;
}

if (require.main === module) {
  hashPasswords().catch((error) => {
    console.error('Ошибка шифрования паролей:', error);
    process.exitCode = 1;
  });
}

module.exports = { hashPasswords };
