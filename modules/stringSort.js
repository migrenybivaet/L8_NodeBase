'use strict';

function normalize(value) {
  return String(value).replace(/\s+/g, '');
}

function sortStringsWithoutSpaces(strings) {
  return [...strings].sort((first, second) =>
    normalize(first).localeCompare(normalize(second))
  );
}

module.exports = sortStringsWithoutSpaces;
