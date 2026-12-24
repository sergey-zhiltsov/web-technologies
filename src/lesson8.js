'use strict';

// Задание 1. Собираем значения свойства, пропуская объекты без него.
function pickPropArray(objects, prop) {
    return objects
        .filter(obj => Object.hasOwn(obj, prop))
        .map(obj => obj[prop]);
}

const students = [
    { name: 'Павел', age: 20 },
    { name: 'Иван', age: 20 },
    { name: 'Эдем', age: 20 },
    { name: 'Денис', age: 20 },
    { name: 'Виктория', age: 20 },
    { age: 40 }
];

console.log('1. Имена студентов');
console.log(pickPropArray(students, 'name'));

// Задание 2. Каждый вызов createCounter создаёт свою переменную count.
// Внутренняя функция сохраняет доступ к ней благодаря замыканию.
function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

console.log('2. Первый счётчик');
const counter1 = createCounter();
counter1();
counter1();

console.log('Второй счётчик');
const counter2 = createCounter();
counter2();
counter2();

// Задание 3. Регулярное выражение выбирает последовательности
// из 5 и более букв. Пробелы и знаки препинания остаются на месте.
function spinWords(text) {
    return text.replace(/\p{L}{5,}/gu, word => [...word].reverse().join(''));
}

console.log('3. Переворот слов');
console.log(spinWords('Привет от Legacy'));
console.log(spinWords('This is a test'));

// Задание 4. В Map храним уже встреченные числа и их индексы.
function twoSum(nums, target) {
    const seen = new Map();

    for (let i = 0; i < nums.length; i++) {
        const needed = target - nums[i];

        // Сначала ищем пару, чтобы не использовать один индекс дважды.
        if (seen.has(needed)) {
            return [seen.get(needed), i];
        }

        seen.set(nums[i], i);
    }

    return [];
}

console.log('4. Индексы двух чисел');
console.log(twoSum([2, 7, 11, 15], 9));

// Задание 5. По формулировке ищем общее начало длиной от двух букв.
function longestCommonPrefix(strs) {
    if (strs.length === 0) return '';

    let prefix = strs[0];
    for (const str of strs) {
        while (!str.startsWith(prefix)) {
            prefix = prefix.slice(0, -1);
        }
    }

    return prefix.length >= 2 ? prefix : '';
}

// В примере задания «ок» — общий суффикс. Ищем его отдельно.
function longestCommonSuffix(strs) {
    if (strs.length === 0) return '';

    let suffix = strs[0];
    for (const str of strs) {
        while (!str.endsWith(suffix)) {
            suffix = suffix.slice(1);
        }
    }

    return suffix.length >= 2 ? suffix : '';
}

const words1 = ['цветок', 'поток', 'хлопок'];
const words2 = ['собака', 'гоночная машина', 'машина'];
const words3 = ['цветок', 'цветной', 'цветы'];

console.log('5. Общее начало и общий конец');
// JSON.stringify показывает пустую строку в кавычках.
for (const words of [words1, words2, words3]) {
    console.log(words);
    console.log('Префикс', JSON.stringify(longestCommonPrefix(words)));
    console.log('Суффикс', JSON.stringify(longestCommonSuffix(words)));
}
