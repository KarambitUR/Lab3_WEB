// Завдання 1.2.2
(function () {
  var names = ["Bill", "John", "Jen", "Jason", "Paul", "Frank", "Steven", "Larry", "Paula", "Laura", "Jim"];

  console.log("=== Завдання 1.2.2 ===");

  for (var i = 0; i < names.length; i++) {
    if (names[i].charAt(0).toLowerCase() === "j") {
      sayGoodBye(names[i]);
    } else {
      sayHello(names[i]);
    }
  }
})();

// Завдання 1.2.3
(function () {
  var names = ["Bill", "John", "Jen", "Jason", "Paul", "Frank", "Steven", "Larry", "Paula", "Laura", "Jim"];

  console.log("\n=== Завдання 1.2.3: селекціонування за сумою ASCII-кодів ===");
  console.log("Якщо сума ASCII-кодів літер імені > 400 — Good Bye, інакше — Hello\n");

  for (var i = 0; i < names.length; i++) {
    var asciiSum = 0;
    for (var k = 0; k < names[i].length; k++) {
      asciiSum += names[i].charCodeAt(k);
    }

    console.log(names[i] + " (ASCII сума = " + asciiSum + "):");
    if (asciiSum > 400) {
      sayGoodBye(names[i]);
    } else {
      sayHello(names[i]);
    }
  }

  console.log("\n=== Завдання 1.2.3: селекціонування за останньою літерою ===");
  console.log("Якщо ім'я закінчується на голосну (a, e, i, o, u) — Hello, інакше — Good Bye\n");

  var vowels = "aeiou";

  for (var i = 0; i < names.length; i++) {
    var lastChar = names[i].charAt(names[i].length - 1).toLowerCase();

    console.log(names[i] + " (остання літера: '" + lastChar + "'):");
    if (vowels.indexOf(lastChar) !== -1) {
      sayHello(names[i]);
    } else {
      sayGoodBye(names[i]);
    }
  }
})();
