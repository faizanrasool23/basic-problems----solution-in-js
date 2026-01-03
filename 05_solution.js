// the vowel counter

function vowelCounter(word) {
  let count = 0;
  let vowels = "FaizanRasool";

  for (let i = 0; i < word.length; i++) {
    if (vowels.includes(word[i])) {
      count++;
    }
  }

  return count;
}

console.log(vowelCounter("Education"));
