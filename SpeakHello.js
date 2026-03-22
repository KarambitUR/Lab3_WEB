var sayHello = (function () {
  var speakWord = "Hello";

  function speak(name) {
    console.log(speakWord + " " + name);
  }

  return speak;
})();
