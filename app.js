/**
 * Online JavaScript IDE & Interpreter Engine
 * Light Theme Edition with Full Stealth Snippets (!1..!9, !!10..!!24) & Human Typing Engine
 */

document.addEventListener('DOMContentLoaded', () => {

  let INITIAL_JS_CODE = `// Welcome to Online JavaScript IDE!
// Write your JavaScript code here and click "Run Code" (or Ctrl+Enter).

function greetUser() {
  const name = prompt("Enter your name:", "Developer");
  console.log(\`Hello, \${name}! Welcome to JS IDE.\`);
}

greetUser();

console.log("\nCounting numbers:");
for (let i = 1; i <= 3; i++) {
  console.log(\`  Number: \${i}\`);
}
`;

  // Parse shareable code parameter if present
  const urlParams = new URLSearchParams(window.location.search);
  const codeParam = urlParams.get('code');
  if (codeParam) {
    try {
      const decodedCode = atob(codeParam);
      if (decodedCode) INITIAL_JS_CODE = decodedCode;
    } catch (e) {
      console.error("Failed to decode shared code parameter.", e);
    }
  }

  // 24 JavaScript Snippets (!1..!9 and !!10..!!24)
  const DEFAULT_SNIPPETS = {
  "!1": {
    "label": "Bilet 1",
    "text": "let chislo = Math.floor(Math.random() * 900) + 100;\n\t\tlet a,b,c,itog\n\t\ta = Math.floor(chislo / 100)\n\t\tb = Math.floor(chislo % 100 / 10)\t\n\t\tc = chislo % 10\n\t\titog = a + b + c\n\t\tif (itog % 5 == 0){\n\t\t\talert('Является')\n\t\t} else{\n\t\t\talert('Не Является')\n\t\t}\n\t\tconsole.log(chislo)"
  },
  "!2": {
    "label": "Bilet 2",
    "text": "let polsovatel = +prompt('Введите сумму зарплаты')\n\t\tlet nalog, itog\n\t\tif (polsovatel > 0 && polsovatel <= 6000){\n\t\t\tnalog = 10 * polsovatel / 100\n\t\t\titog = polsovatel - nalog\n\t\t\talert(\"Налог: \" + nalog + \" Зарплата с вычетом налога: \" + itog)\n\t\t} else if (polsovatel > 6000 && polsovatel <= 10000){\n\t\t\tnalog = 15 * polsovatel / 100\n\t\t\titog = polsovatel - nalog\n\t\t\talert(\"Налог: \" + nalog + \" Зарплата с вычетом налога: \" + itog)\n\t\t} else if (polsovatel > 10000 && polsovatel <= 15000){\n\t\t\tnalog = 17 * polsovatel / 100\n\t\t\titog = polsovatel - nalog\n\t\t\talert(\"Налог: \" + nalog + \" Зарплата с вычетом налога: \" + itog)\n\t\t} else{\n\t\t\tnalog = 20 * polsovatel / 100\n\t\t\titog = polsovatel - nalog\n\t\t\talert(\"Налог: \" + nalog + \" Зарплата с вычетом налога: \" + itog)\n\t\t}"
  },
  "!3": {
    "label": "Bilet 3",
    "text": "let polsovatel = +prompt('Введите сумму зарплаты')\n\t\tlet skidka, itog\n\t\tif (polsovatel > 0 && polsovatel < 5000){\n\t\t\tskidka = 5 * polsovatel / 100\n\t\t\titog = polsovatel - skidka\n\t\t\talert(\"Скидка: \" + skidka + \" Продажа с вычетом скидки: \" + itog)\n\t\t} else if (polsovatel >= 5000 && polsovatel < 15000){\n\t\t\tskidka = 12 * polsovatel / 100\n\t\t\titog = polsovatel - skidka\n\t\t\talert(\"Скидка: \" + skidka + \" Продажа с вычетом скидки: \" + itog)\n\t\t} else if (polsovatel >= 15000 && polsovatel < 25000){\n\t\t\tskidka = 20 * polsovatel / 100\n\t\t\titog = polsovatel - skidka\n\t\t\talert(\"Скидка: \" + skidka + \" Продажа с вычетом скидки: \" + itog)\n\t\t} else{\n\t\t\tskidka = 30 * polsovatel / 100\n\t\t\titog = polsovatel - skidka\n\t\t\talert(\"Скидка: \" + skidka + \" Продажа с вычетом скидки: \" + itog)\n\t\t}"
  },
  "!4": {
    "label": "Bilet 4",
    "text": "let n = +prompt(\"Введите размер массива (более 4):\")\n\t\twhile (n <= 4){\n\t\t\tn = +prompt(\"Размер должен быть больше 4. Введите размер массива:\");\n\t\t}\n\t\tlet arr = []\n\t\tlet s = 0\n\t\tlet p = 1\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tlet m = Math.floor(Math.random() * 26)\n\t\t\tarr.push(m)\n\t\t}\n\t\tconsole.log(arr)\n\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tif(arr[i] % 2 == 0 && arr[i] != 0){\n\t\t\t\ts += arr[i]\n\t\t\t\tp *= arr[i]\n\t\t\t}\n\t\t}\n\t\tconsole.log('Сумма четных чисел: ' + s)\n\t\tconsole.log('Произведение четных чисел: ' + p)"
  },
  "!5": {
    "label": "Bilet 5",
    "text": "let polsovatel = +prompt('Введите время')\n\t\tif (polsovatel >= 4 && polsovatel < 10){\n\t\t\talert(\"Доброе утро\")\n\t\t} else if (polsovatel >= 10 && polsovatel < 16){\n\t\t\talert(\"Добрый день\")\n\t\t} else if (polsovatel >= 16 && polsovatel < 21){\n\t\t\talert(\"Добрый вечер\")\n\t\t} else{\n\t\t\talert(\"Доброй ночи\")\n\t\t}"
  },
  "!6": {
    "label": "Bilet 6",
    "text": "let chislo = Math.floor(Math.random() * 900) + 100;\n\t\tlet a,b,c,itog\n\t\ta = Math.floor(chislo / 100)\n\t\tb = Math.floor(chislo % 100 / 10)\t\n\t\tc = chislo % 10\n\t\titog = a + b + c\n\t\talert(itog)\n\t\tif (itog >= 10){\n\t\t\talert('Является')\n\t\t} else{\n\t\t\talert('Не Является')\n\t\t}"
  },
  "!7": {
    "label": "Bilet 7",
    "text": "let mat = +prompt('Введите оценку по математике')\n\t\tlet rs = +prompt('Введите оценку по русскому языку')\n\t\tlet inf = +prompt('Введите оценку по информатике')\n\t\tlet fis = +prompt('Введите оценку по физике')\n\t\tlet itog = (mat + rs + inf + fis) / 4\n\t\tif (itog >= 4.5){\n\t\t\talert(\"Средний балл: \" + itog + \" Стипендия 5000\")\n\t\t} else if (itog >= 4 && itog < 4.5){\n\t\t\talert(\"Средний балл: \" + itog + \" Стипендия 2500\")\n\t\t} else{\n\t\t\talert(\"Средний балл: \" + itog + \" Стипендия 0\")\n\t\t}"
  },
  "!8": {
    "label": "Bilet 8",
    "text": "let n = +prompt(\"Введите размер массива (более 4):\")\n\t\twhile (n <= 4){\n\t\t\tn = +prompt(\"Размер должен быть больше 4. Введите размер массива:\");\n\t\t}\n\t\tlet arr = []\n\t\tlet sr = 0\n\t\tlet s = 0\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tlet m = Math.floor(Math.random() * 201) - 100\n\t\t\tarr.push(m)\n\t\t}\n\t\t\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tif(arr[i] > 0){\n\t\t\t\tsr += arr[i]\n\t\t\t\ts += 1\n\t\t\t}\n\t\t}\n\t\tsr = sr / s\n\t\tconsole.log(\"Массив: \" + arr)\n\t\tconsole.log('Число положительных чисел: ' + s)\n\t\tconsole.log('Среднее арифметическая число: ' + sr)"
  },
  "!9": {
    "label": "Bilet 9",
    "text": "let n = +prompt(\"Введите размер массива (более 4):\")\n\t\tlet max = null\n\t\twhile (n <= 4){\n\t\t\tn = +prompt(\"Размер должен быть больше 4. Введите размер массива:\");\n\t\t}\n\t\tlet arr = []\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tlet m = Math.floor(Math.random() * 101) - 50\n\t\t\tarr.push(m)\n\t\t}\n\t\t\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tif(arr[i] < 0){\n\t\t\t\tif(max < arr[i] || max == null)\n\t\t\t\tmax = arr[i]\n\t\t\t}\n\t\t}\n\t\tconsole.log(\"Массив: \" + arr)\n\t\tconsole.log('Максимальный отрицательный элемент: ' + max)"
  },
  "!!10": {
    "label": "Bilet 10",
    "text": "let num =[[1,2,3], [4,5,6], [7,8,9]] \n\tlet sum = 0\n\tfor(let i = 0;i < num.length;i++){\n\t\tsum += num[i][i]\n\t\tconsole.log(num[i][i])\n\t}\n\tconsole.log('Сумма главной диагонали: ' + sum)"
  },
  "!!11": {
    "label": "Bilet 11",
    "text": "let n = +prompt(\"Введите размер массива (более 4):\")\n\t\twhile (n <= 4){\n\t\t\tn = +prompt(\"Размер должен быть больше 4. Введите размер массива:\");\n\t\t}\n\t\tlet arr = []\n\t\tlet max, min, minIndex, maxIndex\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tlet m = Math.floor(Math.random() * 51)\n\t\t\tarr.push(m)\n\t\t}\n\t\tmin = arr[0]\n\t\tmax = arr[0]\n\t\tconsole.log('Исходный массив: ' + arr)\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tif(max < arr[i]){\n\t\t\t\tmax = arr[i]\n\t\t\t\tmaxIndex = i\n\t\t\t}\n\t\t\tif(min > arr[i]){\n\t\t\t\tmin = arr[i]\n\t\t\t\tminIndex = i\n\t\t\t}\n\t\t}\n\t\t\tarr[minIndex] = max\n\t\t\tarr[maxIndex] = min\n\t\tconsole.log('После изменение: ' + arr)"
  },
  "!!12": {
    "label": "Bilet 12",
    "text": "function plus(){\n\t\tlet chislo1 = document.getElementById('chislo1').value;\n\t\tlet chislo2 = document.getElementById('chislo2').value;\n\t\tlet otvet = (+chislo1) + (+chislo2);\n\t\tdocument.getElementById('otvet').innerHTML = otvet;\n\t}\n\tfunction minus(){\n\t\tlet chislo1 = document.getElementById('chislo1').value;\n\t\tlet chislo2 = document.getElementById('chislo2').value;\n\t\tlet otvet = chislo1 - chislo2;\n\t\tdocument.getElementById('otvet').innerHTML = otvet;\n\t}\n\tfunction ymn(){\n\t\tlet chislo1 = document.getElementById('chislo1').value;\n\t\tlet chislo2 = document.getElementById('chislo2').value;\n\t\tlet otvet = chislo1 * chislo2;\n\t\tdocument.getElementById('otvet').innerHTML = otvet;\n\t}\n\tfunction delen(){\n\t\tlet chislo1 = document.getElementById('chislo1').value;\n\t\tlet chislo2 = document.getElementById('chislo2').value;\n\t\tlet otvet = chislo1 / chislo2;\n\t\tdocument.getElementById('otvet').innerHTML = otvet;\n\t}"
  },
  "!!13": {
    "label": "Bilet 13",
    "text": "let n = +prompt(\"Введите размер массива (более 4):\")\n\t\tlet count = 0\n\t\twhile (n <= 4){\n\t\t\tn = +prompt(\"Размер должен быть больше 4. Введите размер массива:\");\n\t\t}\n\t\tlet arr = []\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tlet m = Math.floor(Math.random() * 100) - 1\n\t\t\tarr.push(m) \n\t\t}\n\t\t\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tif(arr[i] % 7 == 0 && arr[i] % 5 != 0 && arr[i] % 3 != 0){\n\t\t\t\tcount++\n\t\t\t}\n\t\t}\n\t\tconsole.log(\"Массив: \" + arr)\n\t\tconsole.log('Количество элементов по условию: ' + count)"
  },
  "!!14": {
    "label": "Bilet 14",
    "text": "function st(){\n\t\tlet chislo1 = document.getElementById('chislo1').value;\n\t\tlet chislo2 = document.getElementById('chislo2').value;\n\t\tlet otvet = chislo1 ** chislo2;\n\t\tdocument.getElementById('otvet').innerHTML = otvet;\n\t}\n\tfunction del(){\n\t\tlet chislo1 = document.getElementById('chislo1').value;\n\t\tlet chislo2 = document.getElementById('chislo2').value;\n\t\tlet otvet = Math.floor(chislo1 / chislo2);\n\t\tdocument.getElementById('otvet').innerHTML = otvet;\n\t}\n\tfunction dlos(){\n\t\tlet chislo1 = document.getElementById('chislo1').value;\n\t\tlet chislo2 = document.getElementById('chislo2').value;\n\t\tlet otvet = chislo1 % chislo2;\n\t\tdocument.getElementById('otvet').innerHTML = otvet;\n\t}"
  },
  "!!15": {
    "label": "Bilet 15",
    "text": "let num =[[1,2,3], [4,5,6], [7,8,9]] \n\tconsole.log(\"Массив: \" +num)\n\tfor(let i = 0;i < num.length;i++){\n\t\tnum[i][i] = 7\n\t}\n\tconsole.log('Измененные список: ' + num)"
  },
  "!!16": {
    "label": "Bilet 16",
    "text": "const s = 'Программирование'\n\tconsole.log(s)\n\n\tconsole.log('a) Третий символ- ' + s[2])\n\n\tconsole.log('b) Предпоследний символ- ' + s[s.length - 2])\n\n\tconsole.log('c) Первые пять символов- ' + s.slice(0, 5))\n\n\tconsole.log('d) Строка без последних двух символов- ' + s.slice(0, -2))\n\n\tfor (let i = 0; i < s.length; i += 2) {\n\t  console.log('e) Символы с чётными индексами:', s[i]);\n\t}\n\n\tfor (let i = 1; i < s.length; i += 2) {\n\t  console.log('f) Символы с нечётными индексами:', s[i]);\n\t}\n\n\tconsole.log('g) Строка в обратном порядке:', s.split('').reverse().join(''));\n\n\tfor (let i = s.length - 1; i >= 0; i -= 2) {\n\tconsole.log('h) Через один в обратном порядке:', s[i]);\n\t}\n\n\tconsole.log('i) Длина строки- ' + s.length)"
  },
  "!!17": {
    "label": "Bilet 17",
    "text": "let mat = +prompt('Введите оценку по математике')\n\t\tlet ist = +prompt('Введите оценку по истории')\n\t\tlet rs = +prompt('Введите оценку по русскому языку')\n\t\tlet inf = +prompt('Введите оценку по информатике')\n\t\tlet fis = +prompt('Введите оценку по физике')\n\t\tlet itog = (mat + ist + rs + inf + fis) / 5\n\t\tif (itog >= 4.5){\n\t\t\talert(\"Средний балл: \" + itog + \" Стипендия 3000\")\n\t\t} else if (itog >= 4 && itog < 4.5){\n\t\t\talert(\"Средний балл: \" + itog + \" Стипендия 1500\")\n\t\t} else{\n\t\t\talert(\"Средний балл: \" + itog + \" Стипендия 0\")\n\t\t}"
  },
  "!!18": {
    "label": "Bilet 18",
    "text": "let n = +prompt(\"Введите размер массива (более 4):\")\n\t\twhile (n <= 4){\n\t\t\tn = +prompt(\"Размер должен быть больше 4. Введите размер массива:\");\n\t\t}\n\t\tlet arr = []\n\t\tlet sum = 0\n\t\tlet count = 0\n\t\tlet sr = 0\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tlet m = Math.floor(Math.random() * 26)\n\t\t\tarr.push(m)\n\t\t}\n\t\t\n\t\t\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tif(arr[i] % 2 == 0){\n\t\t\t\tsum += arr[i]\n\t\t\t\tcount++\n\t\t\t}\n\t\t}\n\t\tsr = sum / count\n\t\tconsole.log('Массив: ' + arr)\n\t\tconsole.log('Число четных чисел: ' + count)\n\t\tconsole.log('Среднее арифметическая число: ' + sr)"
  },
  "!!19": {
    "label": "Bilet 19",
    "text": "let polsovatel = +prompt('Введите сумму зарплаты')\n\t\tlet skidka, itog\n\t\tif (polsovatel > 0 && polsovatel < 8000){\n\t\t\tskidka = 7 * polsovatel / 100\n\t\t\titog = polsovatel - skidka\n\t\t\talert(\"Скидка: \" + skidka + \" Продажа с вычетом скидки: \" + itog)\n\t\t} else if (polsovatel >= 8000 && polsovatel < 16000){\n\t\t\tskidka = 14 * polsovatel / 100\n\t\t\titog = polsovatel - skidka\n\t\t\talert(\"Скидка: \" + skidka + \" Продажа с вычетом скидки: \" + itog)\n\t\t} else if (polsovatel >= 16000 && polsovatel < 26000){\n\t\t\tskidka = 20 * polsovatel / 100\n\t\t\titog = polsovatel - skidka\n\t\t\talert(\"Скидка: \" + skidka + \" Продажа с вычетом скидки: \" + itog)\n\t\t} else{\n\t\t\tskidka = 27 * polsovatel / 100\n\t\t\titog = polsovatel - skidka\n\t\t\talert(\"Скидка: \" + skidka + \" Продажа с вычетом скидки: \" + itog)\n\t\t}"
  },
  "!!20": {
    "label": "Bilet 20",
    "text": "let polsovatel = +prompt('Введите сумму зарплаты')\n\t\tlet nalog, itog\n\t\tif (polsovatel > 0 && polsovatel <= 8000){\n\t\t\tnalog = 12 * polsovatel / 100\n\t\t\titog = polsovatel - nalog\n\t\t\talert(\"Зарплата: \" + polsovatel + \" Налог: \" + nalog + \" Зарплата с вычетом налога: \" + itog)\n\t\t} else if (polsovatel > 8000 && polsovatel <= 15000){\n\t\t\tnalog = 15 * polsovatel / 100\n\t\t\titog = polsovatel - nalog\n\t\t\talert(\"Зарплата: \" + polsovatel + \" Налог: \" + nalog + \" Зарплата с вычетом налога: \" + itog)\n\t\t} else if (polsovatel > 15000 && polsovatel <= 20000){\n\t\t\tnalog = 18 * polsovatel / 100\n\t\t\titog = polsovatel - nalog\n\t\t\talert(\"Зарплата: \" + polsovatel + \" Налог: \" + nalog + \" Зарплата с вычетом налога: \" + itog)\n\t\t} else{\n\t\t\tnalog = 20 * polsovatel / 100\n\t\t\titog = polsovatel - nalog\n\t\t\talert(\"Зарплата: \" + polsovatel + \" Налог: \" + nalog + \" Зарплата с вычетом налога: \" + itog)\n\t\t}"
  },
  "!!21": {
    "label": "Bilet 21",
    "text": "let a = +prompt('Введите число отрезка A')\n\t\tlet b = +prompt('Введите число отрезка B')\n\t\twhile(a <= b){\n\t\t\ta = +prompt('Отрезок A, должен быть больше B')\n\t\t    b = +prompt('Отрезок B, должен быть меньше A')\n\t\t}\n\t\tfor(let i = 0;i < a;i++){\n\t\t\tif(a > b){\n\t\t\t\ta -= b\n\t\t\t}\n\t\t}\n\t\tconsole.log(\"Длина не занятой части отрезка A - \" + a)"
  },
  "!!22": {
    "label": "Bilet 22",
    "text": "let n = +prompt(\"Введите размер массива (более 4):\")\n\t\twhile (n <= 4){\n\t\t\tn = +prompt(\"Размер должен быть больше 4. Введите размер массива:\");\n\t\t}\n\t\tlet arr = []\n\t\tlet s = 0\n\t\tlet p = 1\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tlet m = Math.floor(Math.random() * 61) + 25\n\t\t\tarr.push(m)\n\t\t}\n\t\tconsole.log(arr)\n\n\t\tfor(let i = 0;i < n;i++){\n\t\t\tif(arr[i] % 2 != 0){\n\t\t\t\ts += arr[i]\n\t\t\t\tp *= arr[i]\n\t\t\t}\n\t\t}\n\t\tconsole.log('Сумма нечетных чисел: ' + s)\n\t\tconsole.log('Произведение нечетных чисел: ' + p)"
  },
  "!!23": {
    "label": "Bilet 23",
    "text": "let n = +prompt('Введите количество геометрических узлов')\n\t\twhile (n <= 2){\n\t\t\tn = +prompt(\"Ошибка. Углов должно быть больше\");\n\t\t}\n\t\tif (n == 3){\n\t\t\talert(\"Треугольник\")\n\t\t} else if (n == 4){\n\t\t\talert(\"Четырехугольник\")\n\t\t} else if (n == 5){\n\t\t\talert(\"Пятиугольник\")\n\t\t} else if (n == 6){\n\t\t\talert(\"Шестиугольник\")\n\t\t} else if (n == 7){\n\t\t\talert(\"Семиугольник\")\n\t\t} else if (n == 8){\n\t\t\talert(\"Восьмиугольник\")\n\t\t} else if (n > 8){\n\t\t\talert(\"Многоугольник\")\n\t\t}"
  },
  "!!24": {
    "label": "Bilet 24",
    "text": "let n = +prompt('Введите номер месяца')\n\t\tif (n >= 3 && n <= 5){\n\t\t\talert(\"Весна\")\n\t\t} else if (n >= 6 && n <= 8){\n\t\t\talert(\"Лето\")\n\t\t} else if (n >= 9 && n <= 11){\n\t\t\talert(\"Осень\")\n\t\t} else if (n == 12 || n == 1 || n == 2){\n\t\t\talert(\"Зима\")\n\t\t}"
  }
};

  // State
  let snippets = loadSnippets();
  let tabs = [
    { id: 'main-js', title: 'main.js', content: INITIAL_JS_CODE, active: true }
  ];
  let activeTabId = 'main-js';

  // History Stack for Undo/Redo
  let historyStack = [];
  let historyIndex = -1;

  // DOM Elements
  const textarea = document.getElementById('editor-textarea');
  const gutter = document.getElementById('editor-gutter');
  const footerPos = document.getElementById('footer-pos');
  const editorTabs = document.getElementById('editor-tabs');

  const terminalScreen = document.getElementById('terminal-screen');
  const promptRow = document.getElementById('prompt-row');
  const runBtn = document.getElementById('run-btn');

  const btnClearOut = document.getElementById('btn-clear-out');
  const btnCopyOut = document.getElementById('btn-copy-out');
  const btnDownloadOut = document.getElementById('btn-download-out');

  function loadSnippets() {
    const saved = localStorage.getItem('online_js_snippets');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return Object.assign({}, DEFAULT_SNIPPETS, parsed);
      } catch (e) {}
    }
    return Object.assign({}, DEFAULT_SNIPPETS);
  }

  function getActiveTab() {
    return tabs.find(t => t.id === activeTabId);
  }

  function initEditor() {
    const tab = getActiveTab();
    if (tab) {
      textarea.value = tab.content;
      updateEditorDisplay();
    }
    renderTabs();
    saveHistoryState();
  }

  function updateEditorDisplay() {
    const text = textarea.value;
    const tab = getActiveTab();
    if (tab) tab.content = text;

    // Line Numbers Gutter
    const lines = text.split('\n');
    const { line: curLine } = getCaretPosition();

    let gutterHTML = '';
    for (let i = 1; i <= lines.length; i++) {
      const isActive = i === curLine ? ' active' : '';
      gutterHTML += `<div class="gutter-line${isActive}">${i}</div>`;
    }
    gutter.innerHTML = gutterHTML;

    updateCaretStatus();
  }

  function getCaretPosition() {
    const pos = textarea.selectionStart;
    const text = textarea.value;
    const lines = text.substring(0, pos).split('\n');
    return {
      line: lines.length,
      col: lines[lines.length - 1].length + 1
    };
  }

  function updateCaretStatus() {
    const { line, col } = getCaretPosition();
    footerPos.textContent = `Line ${line}, Column ${col}`;
  }

  // ==========================================================================
  // Undo / Redo History Core
  // ==========================================================================
  function saveHistoryState() {
    if (historyIndex >= 0 && historyStack[historyIndex].content === textarea.value && historyStack[historyIndex].tabId === activeTabId) {
      return;
    }
    historyStack = historyStack.slice(0, historyIndex + 1);
    historyStack.push({
      tabId: activeTabId,
      content: textarea.value,
      cursorStart: textarea.selectionStart,
      cursorEnd: textarea.selectionEnd
    });
    historyIndex = historyStack.length - 1;
  }

  document.getElementById('undo-editor')?.addEventListener('click', () => {
    if (historyIndex > 0) {
      historyIndex--;
      const state = historyStack[historyIndex];
      if (activeTabId !== state.tabId) switchTab(state.tabId);
      textarea.value = state.content;
      textarea.selectionStart = state.cursorStart;
      textarea.selectionEnd = state.cursorEnd;
      updateEditorDisplay();
    }
  });

  document.getElementById('redo-editor')?.addEventListener('click', () => {
    if (historyIndex < historyStack.length - 1) {
      historyIndex++;
      const state = historyStack[historyIndex];
      if (activeTabId !== state.tabId) switchTab(state.tabId);
      textarea.value = state.content;
      textarea.selectionStart = state.cursorStart;
      textarea.selectionEnd = state.cursorEnd;
      updateEditorDisplay();
    }
  });

  // ==========================================================================
  // Command Snippet Expansion (!1..!9, !!10..!!24 and ?!1, ?!!10 human mode)
  // ==========================================================================
  let isHumanTypingActive = false;
  let isCapsLockActive = true;
  let activeTypingSessionId = 0;

  function updateCapsLockState(e) {
    if (e && typeof e.getModifierState === 'function') {
      isCapsLockActive = e.getModifierState('CapsLock');
    }
  }

  window.addEventListener('keydown', (e) => {
    updateCapsLockState(e);
    if (e.key === 'CapsLock') {
      isCapsLockActive = !isCapsLockActive;
    }
    if (e.key === 'Escape') {
      isHumanTypingActive = false;
      activeTypingSessionId++;
    }
  }, true);

  window.addEventListener('keyup', updateCapsLockState, true);
  window.addEventListener('mousemove', updateCapsLockState, true);
  window.addEventListener('mousedown', updateCapsLockState, true);
  window.addEventListener('click', updateCapsLockState, true);

  function checkSnippetTrigger() {
    const text = textarea.value;
    const pos = textarea.selectionStart;
    const textBefore = text.substring(0, pos);
    const match = textBefore.match(/(\??)(!!\d+|!\d+)$/);

    if (match) {
      const isSlowHuman = match[1] === '?';
      const triggerKey = match[2];
      if (snippets[triggerKey]) {
        isHumanTypingActive = false;
        activeTypingSessionId++;
        expandSnippet(triggerKey, match.index, pos, isSlowHuman);
      }
    }
  }

  function expandSnippet(triggerKey, matchIndex, endPos, isSlowHuman = false) {
    const snippet = snippets[triggerKey];
    if (!snippet) return;

    if (isSlowHuman) {
      typeSnippetHumanLike(snippet.text, matchIndex, endPos);
    } else {
      isHumanTypingActive = false;
      const fullText = textarea.value;
      const snippetText = snippet.text;

      textarea.value = fullText.substring(0, matchIndex) + snippetText + fullText.substring(endPos);
      
      const newPos = matchIndex + snippetText.length;
      textarea.selectionStart = newPos;
      textarea.selectionEnd = newPos;

      updateEditorDisplay();
      saveHistoryState();
    }
  }

  function findMatchingSnippetPrefixIndex(snippetText, currentEditorText) {
    const limit = Math.min(snippetText.length, currentEditorText.length);
    for (let k = limit; k >= 0; k--) {
      if (snippetText.startsWith(currentEditorText.substring(0, k))) {
        return k;
      }
    }
    return 0;
  }

  async function typeSnippetHumanLike(snippetText, matchIndex, endPos) {
    activeTypingSessionId++;
    const currentSessionId = activeTypingSessionId;
    isHumanTypingActive = true;
    isCapsLockActive = true;

    const fullText = textarea.value;
    const textAfter = fullText.substring(endPos);
    let curText = fullText.substring(0, matchIndex);

    textarea.value = curText + textAfter;
    let currentPos = matchIndex;
    textarea.selectionStart = currentPos;
    textarea.selectionEnd = currentPos;
    updateEditorDisplay();

    const sleep = (ms) => new Promise(res => setTimeout(res, ms));

    const chars = snippetText.split('');
    let isPrevSpace = false;

    for (let i = 0; i < chars.length; i++) {
      if (activeTypingSessionId !== currentSessionId || !isHumanTypingActive) break;

      // CapsLock Control
      if (!isCapsLockActive) {
        while (!isCapsLockActive && isHumanTypingActive && activeTypingSessionId === currentSessionId) {
          await sleep(40);
        }
        if (!isHumanTypingActive || activeTypingSessionId !== currentSessionId) break;

        // Sync index i and currentPos after CapsLock is back ON
        const textFromMatch = textarea.value.substring(matchIndex);
        const matchedLen = findMatchingSnippetPrefixIndex(snippetText, textFromMatch);

        i = matchedLen;
        currentPos = matchIndex + i;
        textarea.selectionStart = currentPos;
        textarea.selectionEnd = currentPos;
        updateEditorDisplay();

        if (i >= chars.length) break;
      }

      // Detection of editor clear / reset during typing
      if (i > 3 && textarea.value.trim() === '') {
        matchIndex = 0;
        currentPos = 0;
        textarea.value = '';
        updateEditorDisplay();
        i = -1;
        await sleep(400);
        continue;
      }

      const ch = chars[i];

      // Hesitation before digits (0-9) or special symbols
      if (/[0-9]/.test(ch)) {
        await sleep(Math.floor(Math.random() * 450) + 350);
      } else if (/[()!?:\$,\[\]{}='"+\-*%\/<>#]/.test(ch)) {
        await sleep(Math.floor(Math.random() * 500) + 400);
      }

      // Simulated Typo Chance (10% chance for alphabetic letters)
      const isAlpha = /[a-zA-Zа-яА-Я]/.test(ch);
      if (isAlpha && Math.random() < 0.10) {
        const wrongChar = String.fromCharCode(ch.charCodeAt(0) + (Math.random() > 0.5 ? 1 : -1));
        textarea.value = textarea.value.substring(0, currentPos) + wrongChar + textarea.value.substring(currentPos);
        currentPos++;
        textarea.selectionStart = currentPos;
        textarea.selectionEnd = currentPos;
        updateEditorDisplay();
        
        await sleep(Math.floor(Math.random() * 300) + 350);

        textarea.value = textarea.value.substring(0, currentPos - 1) + textarea.value.substring(currentPos);
        currentPos--;
        textarea.selectionStart = currentPos;
        textarea.selectionEnd = currentPos;
        updateEditorDisplay();

        await sleep(Math.floor(Math.random() * 250) + 250);
      }

      textarea.value = textarea.value.substring(0, currentPos) + ch + textarea.value.substring(currentPos);
      currentPos++;
      textarea.selectionStart = currentPos;
      textarea.selectionEnd = currentPos;

      updateEditorDisplay();
      textarea.scrollTop = textarea.scrollHeight;

      let delay = Math.floor(Math.random() * 200) + 160;

      if (ch === '\n') {
        delay = Math.floor(Math.random() * 1600) + 1200;
        isPrevSpace = false;
      } else if (ch === ' ') {
        if (isPrevSpace) {
          delay = Math.floor(Math.random() * 80) + 80;
        } else {
          delay = Math.floor(Math.random() * 160) + 180;
          isPrevSpace = true;
        }
      } else {
        isPrevSpace = false;
      }

      await sleep(delay);
    }

    if (activeTypingSessionId === currentSessionId) {
      saveHistoryState();
      isHumanTypingActive = false;
    }
  }

  // Block manual keyboard typing while human script auto-typing is active & CapsLock is ON
  textarea.addEventListener('beforeinput', (e) => {
    if (isHumanTypingActive && isCapsLockActive) {
      e.preventDefault();
    }
  });

  textarea.addEventListener('input', () => {
    if (textarea.value.trim() === '') {
      isHumanTypingActive = false;
    }
    updateEditorDisplay();
    checkSnippetTrigger();
    saveHistoryState();
  });

  textarea.addEventListener('keyup', updateCaretStatus);
  textarea.addEventListener('click', updateCaretStatus);

  textarea.addEventListener('scroll', () => {
    gutter.scrollTop = textarea.scrollTop;
  });

  textarea.addEventListener('keydown', (e) => {
    if (isHumanTypingActive && isCapsLockActive) {
      if (
        e.key.startsWith('F') ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.key === 'CapsLock' ||
        e.key === 'Escape'
      ) {
        return;
      }
      e.preventDefault();
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const pos = textarea.selectionStart;
      const text = textarea.value;

      const textBefore = text.substring(0, pos);
      const match = textBefore.match(/(\??)(!!\d+|!\d+)$/);
      if (match && snippets[match[2]]) {
        expandSnippet(match[2], match.index, pos, match[1] === '?');
        return;
      }

      // 2 Spaces Indentation for JS
      textarea.value = text.substring(0, pos) + '  ' + text.substring(textarea.selectionEnd);
      textarea.selectionStart = textarea.selectionEnd = pos + 2;
      updateEditorDisplay();
      saveHistoryState();
    }

    if (e.ctrlKey && e.key === 'Enter') {
      e.preventDefault();
      runJavaScriptCode();
    }
  });

  // ==========================================================================
  // JavaScript Sandbox Execution Engine & Output Console
  // ==========================================================================
  function clearTerminal() {
    terminalScreen.querySelectorAll('.term-line.stdout, .term-line.stderr, .term-line.info').forEach(el => el.remove());
  }

  function appendToTerminal(text, type = 'stdout') {
    const div = document.createElement('div');
    div.className = `term-line ${type}`;
    div.textContent = text;
    terminalScreen.insertBefore(div, promptRow);
    terminalScreen.scrollTop = terminalScreen.scrollHeight;
  }

  function runJavaScriptCode() {
    const code = textarea.value;
    clearTerminal();
    appendToTerminal('$ node main.js', 'info');

    // Intercept console outputs & prompt inputs
    const logs = [];
    const origLog = console.log;
    const origError = console.error;
    const origWarn = console.warn;
    const origInfo = console.info;
    const origPrompt = window.prompt;

    console.log = function(...args) {
      appendToTerminal(args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' '), 'stdout');
      origLog.apply(console, args);
    };

    console.error = function(...args) {
      appendToTerminal(args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' '), 'stderr');
      origError.apply(console, args);
    };

    console.warn = function(...args) {
      appendToTerminal('[Warn] ' + args.map(a => String(a)).join(' '), 'stderr');
      origWarn.apply(console, args);
    };

    console.info = function(...args) {
      appendToTerminal('[Info] ' + args.map(a => String(a)).join(' '), 'info');
      origInfo.apply(console, args);
    };

    window.prompt = function(message, defaultVal) {
      const res = origPrompt.call(window, message, defaultVal);
      appendToTerminal(`${message || 'Input:'} ${res !== null ? res : ''}`, 'info');
      return res;
    };

    const restoreGlobals = () => {
      console.log = origLog;
      console.error = origError;
      console.warn = origWarn;
      console.info = origInfo;
      window.prompt = origPrompt;
    };

    try {
      // Safe sandboxed async function execution
      const asyncRunner = new Function(`return (async () => {
        ${code}
      })();`);

      asyncRunner().then(() => {
        appendToTerminal('\n[Process completed successfully]', 'info');
      }).catch(err => {
        appendToTerminal(`RuntimeError: ${err.message}`, 'stderr');
        if (err.stack) {
          const firstStackLine = err.stack.split('\n')[1] || '';
          appendToTerminal(`  ${firstStackLine.trim()}`, 'stderr');
        }
      }).finally(() => {
        restoreGlobals();
      });
    } catch (syntaxErr) {
      appendToTerminal(`SyntaxError: ${syntaxErr.message}`, 'stderr');
      restoreGlobals();
    }
  }

  // Bind Run Button & Terminal Tools
  runBtn?.addEventListener('click', runJavaScriptCode);

  btnClearOut?.addEventListener('click', clearTerminal);
  btnCopyOut?.addEventListener('click', () => {
    const textLines = Array.from(terminalScreen.querySelectorAll('.term-line')).map(l => l.textContent).join('\n');
    navigator.clipboard.writeText(textLines);
    alert("Console output copied to clipboard!");
  });
  btnDownloadOut?.addEventListener('click', () => {
    const textLines = Array.from(terminalScreen.querySelectorAll('.term-line')).map(l => l.textContent).join('\n');
    const blob = new Blob([textLines], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'console_output.txt';
    a.click();
  });

  document.getElementById('start-term')?.addEventListener('click', () => {
    clearTerminal();
    appendToTerminal('** JavaScript Environment Reset **', 'info');
  });

  document.getElementById('term-expand')?.addEventListener('click', () => {
    document.querySelector('.terminal-pane')?.classList.toggle('expanded');
  });

  document.getElementById('toggle-split')?.addEventListener('click', () => {
    const editorPane = document.querySelector('.editor-pane');
    const terminalPane = document.querySelector('.terminal-pane');
    if (editorPane.style.display === 'none') {
      editorPane.style.display = 'flex';
      terminalPane.style.display = 'flex';
    } else {
      editorPane.style.display = 'flex';
      terminalPane.style.display = 'none';
    }
  });

  document.getElementById('toggle-theme')?.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    alert("Theme preference toggled.");
  });

  // Open File
  document.getElementById('open_file')?.addEventListener('click', () => {
    document.getElementById('file-input')?.click();
  });

  document.getElementById('file-input')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      createNewTab(file.name, evt.target.result);
    };
    reader.readAsText(file);
  });

  // Save File
  document.getElementById('save_file')?.addEventListener('click', () => {
    const tab = getActiveTab();
    if (!tab) return;
    const blob = new Blob([textarea.value], { type: 'text/javascript' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = tab.title;
    a.click();
  });

  // Reset Code
  document.getElementById('reset_code')?.addEventListener('click', () => {
    if (confirm("Reset current editor code?")) {
      textarea.value = INITIAL_JS_CODE;
      updateEditorDisplay();
      clearTerminal();
      saveHistoryState();
    }
  });

  // Share Code
  document.getElementById('share-btn')?.addEventListener('click', () => {
    const encoded = btoa(textarea.value);
    const shareURL = `${window.location.origin}${window.location.pathname}?code=${encoded}`;
    navigator.clipboard.writeText(shareURL);
    alert("Shareable link copied to clipboard!");
  });

  // ==========================================================================
  // Tab Management
  // ==========================================================================
  function renderTabs() {
    if (!editorTabs) return;
    editorTabs.innerHTML = '';
    tabs.forEach(tab => {
      const li = document.createElement('li');
      li.className = `tab ${tab.active ? 'active' : ''}`;
      li.dataset.tabId = tab.id;
      li.innerHTML = `
        <span class="tab-label">${tab.title}</span>
        <span class="tab-close">&times;</span>
      `;
      
      li.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-close')) {
          e.stopPropagation();
          closeTab(tab.id);
        } else {
          switchTab(tab.id);
        }
      });
      editorTabs.appendChild(li);
    });

    const addBtnLi = document.createElement('li');
    addBtnLi.id = 'new_file_btn';
    addBtnLi.style.display = 'flex';
    addBtnLi.style.alignItems = 'center';
    addBtnLi.innerHTML = `<button type="button" class="add-tab-btn" id="create_tab" title="New File"><i class="fas fa-plus"></i></button>`;
    addBtnLi.querySelector('#create_tab')?.addEventListener('click', () => {
      const fileName = prompt("Enter new JavaScript file name:", `file_${tabs.length + 1}.js`);
      if (fileName) {
        let cleanName = fileName.trim();
        if (!cleanName.endsWith('.js') && !cleanName.endsWith('.ts')) cleanName += '.js';
        createNewTab(cleanName, `// Code for ${cleanName}\n`);
      }
    });
    editorTabs.appendChild(addBtnLi);
  }

  function switchTab(id) {
    const curTab = getActiveTab();
    if (curTab) curTab.content = textarea.value;

    tabs.forEach(t => t.active = (t.id === id));
    activeTabId = id;
    
    const nextTab = getActiveTab();
    if (nextTab) {
      textarea.value = nextTab.content;
      updateEditorDisplay();
    }
    renderTabs();
    saveHistoryState();
  }

  function createNewTab(title, content) {
    const id = 'tab-' + Date.now();
    tabs.forEach(t => t.active = false);
    tabs.push({ id, title, content, active: true });
    activeTabId = id;
    textarea.value = content;
    updateEditorDisplay();
    renderTabs();
    saveHistoryState();
  }

  function closeTab(id) {
    if (tabs.length <= 1) return;
    const index = tabs.findIndex(t => t.id === id);
    tabs = tabs.filter(t => t.id !== id);
    if (activeTabId === id) {
      const newActive = tabs[Math.max(0, index - 1)];
      activeTabId = newActive.id;
      newActive.active = true;
      textarea.value = newActive.content;
      updateEditorDisplay();
    }
    renderTabs();
    saveHistoryState();
  }

  // Initialize
  initEditor();
});
