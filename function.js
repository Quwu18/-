// 1. Базовый вызов
function sayHello() {
  console.log("Hello, JS!");
}

// 2. Параметры
function greet(name) {
  console.log(`Hello, ${name}`);
}

// 3. Приветствие с проверкой
function greetWithCheck(name) {
  if (name === undefined) {
    return "Hello, stranger";
  }
  return `Hello, ${name}`;
}

// 4. Возведение в квадрат
function square(x) {
  return x * x;
}

// 5. Сумма массива
function sumArray(arr) {
  return arr.reduce((sum, current) => sum + current, 0);
}

// 6. Минимум из двух
function min(a, b) {
  return a < b ? a : b;
}

// 7. Стрелочные функции
const double = (x) => x * 2;

// 8. Колбэк
function apply(fn, x) {
  return fn(x);
}

// 9. Фильтр по длине слова
function filterByLength(words, minLen) {
  return words.filter(word => word.length > minLen);
}

// 10. Работа с массивом
function toUpperArray(arr) {
  return arr.map(str => str.toUpperCase());
}

// 11. Значение по умолчанию
function power(base, exp = 2) {
  return Math.pow(base, exp);
}

// 12. Проверка на чётность
function isEven(n) {
  return n % 2 === 0;
}

// 13. Округление вниз
function floorNumber(n) {
  return Math.floor(n);
}

// 14. Диапазон
function inRange(x, a, b) {
  return x >= a && x <= b;
}

// 15. Повтор строки
function repeatText(text, times) {
  return text.repeat(times);
}

// Примеры использования функций:

// 1
sayHello(); // "Hello, JS!"

// 2
greet("Alice"); // "Hello, Alice"

// 3
console.log(greetWithCheck("Bob")); // "Hello, Bob"
console.log(greetWithCheck()); // "Hello, stranger"

// 4
console.log(square(5)); // 25

// 5
console.log(sumArray([1, 2, 3, 4])); // 10

// 6
console.log(min(10, 3)); // 3

// 7
console.log(double(7)); // 14

// 8
console.log(apply(n => n + 1, 5)); // 6

// 9
console.log(filterByLength(["hi", "hello", "world"], 3)); // ["hello", "world"]

// 10
console.log(toUpperArray(["hello", "world"])); // ["HELLO", "WORLD"]

// 11
console.log(power(3)); // 9
console.log(power(2, 3)); // 8

// 12
console.log(isEven(4)); // true
console.log(isEven(7)); // false

// 13
console.log(floorNumber(4.9)); // 4
console.log(floorNumber(-2.1)); // -3

// 14
console.log(inRange(5, 1, 10)); // true
console.log(inRange(0, 1, 10)); // false

// 15
console.log(repeatText("ha", 3)); // "hahaha"
console.log(repeatText("JS", 1)); // "JS"