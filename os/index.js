'use strict';

const os = require('os');

const GIGABYTE = 1024 ** 3;
const MIN_FREE_MEMORY_GB = 4;
const ADMIN_ACCESS_MODE = 'admin';

function getNetworkInterfaces() {
  const interfaces = os.networkInterfaces();

  return Object.entries(interfaces).flatMap(([name, addresses]) =>
    (addresses || [])
      .filter((address) => !address.internal)
      .map((address) => ({
        name,
        address: address.address,
        family: address.family,
        mac: address.mac,
      }))
  );
}

function getSystemInfo() {
  return {
    platform: os.platform(),
    arch: os.arch(),
    freeMemoryGb: Number((os.freemem() / GIGABYTE).toFixed(2)),
    homeDirectory: os.homedir(),
    username: os.userInfo().username,
    hostname: os.hostname(),
    networkInterfaces: getNetworkInterfaces(),
  };
}

function printSystemInfo() {
  const info = getSystemInfo();

  console.log(`Операционная система: ${info.platform} (${info.arch})`);
  console.log(`Имя компьютера: ${info.hostname}`);
  console.log(`Имя пользователя: ${info.username}`);
  console.log(`Главная директория: ${info.homeDirectory}`);
  console.log(`Свободная память: ${info.freeMemoryGb} ГБ`);

  if (info.networkInterfaces.length === 0) {
    console.log('Сетевые интерфейсы: не найдены');
    return;
  }

  console.log('Сетевые интерфейсы:');
  info.networkInterfaces.forEach((networkInterface) => {
    console.log(
      `  ${networkInterface.name}: ${networkInterface.address} ` +
        `(${networkInterface.family}, MAC ${networkInterface.mac})`
    );
  });
}

function isFreeMemoryMoreThan(minGb = MIN_FREE_MEMORY_GB) {
  return os.freemem() > minGb * GIGABYTE;
}

function runIfAccessAllowed(callback, accessMode = process.env.ACCESS_MODE) {
  if (accessMode !== ADMIN_ACCESS_MODE) {
    console.log(
      `Доступ запрещён: режим «${accessMode || 'не задан'}» не позволяет вывести информацию об ОС.`
    );
    return false;
  }

  callback();
  return true;
}

module.exports = {
  getNetworkInterfaces,
  getSystemInfo,
  printSystemInfo,
  isFreeMemoryMoreThan,
  runIfAccessAllowed,
};
