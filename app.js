function third(word) {
  return word.filter(soz => soz.length === 3);
}

const word = ["horse", "dog", "rabbit"];
console.log(third(word));





function countEvensAndOdds(arr) {
  const first = arr.filter(n => n % 2 === 0).length;
  const second = arr.filter(n => n % 2 !== 0).length;

  return [first, second];
}

const numbers = [5, 8, 12, 13, 14];
console.log(countEvensAndOdds(numbers));
