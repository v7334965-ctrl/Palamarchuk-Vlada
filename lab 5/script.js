
document.getElementById("checkNumber").addEventListener("click", function() {
    const number = Number(document.getElementById("number").value);
    const result = document.getElementById("result1");

    if (!Number.isInteger(number) || number < 2) {
        result.textContent = "Введите целое число больше 1";
        return;
    }

    let isPrime = true;

    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        result.textContent = number + " — простое число";
    } else {
        result.textContent = number + " — не простое число";
    }

    console.log(result.textContent);
});

document.getElementById("calculateSum").addEventListener("click", function() {
    const input = document.getElementById("arrayA").value.trim();
    const result = document.getElementById("resultA");

    if (input === "") {
        result.textContent = "Введите числа";
        return;
    }

    const numbers = input.split(/\s+/);
    let sum = 0;
    let found = false;

    for (let i = 0; i < numbers.length; i++) {
        const number = Number(numbers[i]);

        if (!Number.isFinite(number)) {
            result.textContent = "Введите корректные числа";
            return;
        }
    }

    for (let i = 0; i < numbers.length; i++) {
        const number = Number(numbers[i]);

        if (Math.sin(number) > 0) {
            found = true;
            break;
        }

        sum += number;
    }

    if (found) {
        result.textContent = "Сумма элементов: " + sum;
    } else {
        result.textContent = "Нет элементов с положительным синусом";
    }
});

document.getElementById("filterArray").addEventListener("click", function() {
    const input = document.getElementById("arrayB").value.trim();
    const result = document.getElementById("resultB");

    if (input === "") {
        result.textContent = "Введите числа";
        return;
    }

    const numbers = input.split(/\s+/).map(Number);

    if (numbers.some(number => !Number.isFinite(number))) {
        result.textContent = "Введите корректные числа";
        return;
    }

    const filtered = numbers.filter(function(number) {
        const integer = Math.abs(Math.trunc(number));
        const digits = String(integer).split("");

        const allEven = digits.every(function(digit) {
            return Number(digit) % 2 === 0;
        });

        return !allEven;
    });

    result.textContent = "Результат: " + 
        (filtered.length ? filtered.join(", ") : "Массив пуст");
});

document.getElementById("countSyllables").addEventListener("click", function() {
    const word = document.getElementById("word").value.trim().toLowerCase();
    const result = document.getElementById("result4");

    if (!/^[а-яё]+$/.test(word)) {
        result.textContent = "Введите одно русское слово";
        return;
    }

    const vowels = "аеёиоуыэюя";
    let count = 0;

    for (let i = 0; i < word.length; i++) {
        if (vowels.includes(word[i])) {
            count++;
        }
    }

    result.textContent = "Количество слогов: " + count;
});
