document.addEventListener('DOMContentLoaded', function () {
  const typewriter = document.getElementById('typewriter');

  const sentences = [
    "Compliance Filing",
    "Bank Account",
    "Legal Consultation",
    "ITIN (Individual Taxpayer Identification Number)",
    "Business Formation In US.",
    "EIN (Employer Identification Number)"
  ];

  const typingSpeed = 50;
  const displayTime = 2000;

  let currentSentence = 0;
  let currentChar = 0;

  function startTyping() {
    if (currentSentence >= sentences.length) {
      currentSentence = 0;
    }

    typewriter.innerHTML = '';
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    typewriter.appendChild(cursor);

    currentChar = 0;
    typeNextCharacter();
  }

  function typeNextCharacter() {
    const sentence = sentences[currentSentence];
    const cursor = document.querySelector('.cursor');
    if (cursor) cursor.remove();

    currentChar++;

    // Split sentence into first word and rest
    const firstSpaceIndex = sentence.indexOf(" ");
    let firstWord = "", rest = "";
    if (firstSpaceIndex === -1) {
      firstWord = sentence;
      rest = "";
    } else {
      firstWord = sentence.slice(0, firstSpaceIndex);
      rest = sentence.slice(firstSpaceIndex);
    }

    let displayText = "";

    if (currentChar <= firstWord.length) {
      // Typing first word
      const partialFirst = firstWord.slice(0, currentChar);
      displayText = `<span>${partialFirst}</span>`;
    } else {
      // First word complete, continue with rest
      const typedRest = rest.slice(0, currentChar - firstWord.length);
      displayText = `<span>${firstWord}</span>${typedRest}`;
    }

    typewriter.innerHTML = displayText;
    typewriter.appendChild(cursor);

    if (currentChar < sentence.length) {
      setTimeout(typeNextCharacter, typingSpeed);
    } else {
      setTimeout(() => {
        currentSentence++;
        startTyping();
      }, displayTime);
    }
  }

  startTyping();
});
