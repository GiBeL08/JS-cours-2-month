function getRandom(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function shuffle(arr) {
  const source = [...arr];
  const result = [];

  while (source.length > 0) {
    const index = getRandom(0, source.length);
    const [item] = source.splice(index, 1);
    result.push(item);
  }

  return result;
}

console.log(shuffle([1, 2, 3, 4, 5, 6, 7]));
console.log(shuffle(["туз", "король", "дама", "валет", "10", "9", "8"]));
