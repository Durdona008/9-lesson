// 2-masala
function addFirstEven(arr) {
  const firstEven = arr.find(n => n % 2 === 0);
  if (firstEven === undefined) return arr;

  return arr.map(n =>
    n % 2 === 0 ? n + firstEven : n
  );
}
console.log( addFirstEven([1, 4, 5, 2, 33, 1, 8, 22]));



// 3-masala
function addLastOdd(arr) {
  const odds = arr.filter(n => n % 2 !== 0);
  if (odds.length === 0) return arr;

  const lastOdd = odds[odds.length - 1];

  return arr.map(n =>
    n % 2 !== 0 ? n + lastOdd : n
  );
}
console.log( addLastOdd([2, 55, 2, 21, 44, 3]));

// 4-masala

function swapMinMax(arr) {
  let min = Math.min(...arr);
  let max = Math.max(...arr);

  let minIndex = arr.indexOf(min);
  let maxIndex = arr.indexOf(max);

  let newArr = [...arr];
  [newArr[minIndex], newArr[maxIndex]] =
  [newArr[maxIndex], newArr[minIndex]];

  return newArr;
}
console.log( swapMinMax([23, 43, 12, 56, 64]));


// 5-masala
function zeroBetweenMinMax(arr) {
  let minIndex = arr.indexOf(Math.min(...arr));
  let maxIndex = arr.indexOf(Math.max(...arr));

  let start = Math.min(minIndex, maxIndex);
  let end = Math.max(minIndex, maxIndex);

  return arr.map((n, i) =>
    i > start && i < end ? 0 : n
  );
}

console.log( zeroBetweenMinMax([2, 54, 4, 11, 1, 34, 11]));


// 6-masala
function reverseBetweenMinMax(arr) {
  let minIndex = arr.indexOf(Math.min(...arr));
  let maxIndex = arr.indexOf(Math.max(...arr));

  let start = Math.min(minIndex, maxIndex);
  let end = Math.max(minIndex, maxIndex);

  let middle = arr.slice(start + 1, end).reverse();

  return [
    ...arr.slice(0, start + 1),
    ...middle,
    ...arr.slice(end)
  ];
}
console.log( reverseBetweenMinMax([2, 54, 4, 11, 1, 34, 11]));



// 7-masala
function removeNumber(arr, k) {
  return arr.filter((_, index) => index !== k);
}

removeNumber([54, 23, 65, 12], 1);


function removeDuplicate(arr) {
  let result = [arr[0]];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] !== arr[i - 1]) {
      result.push(arr[i]);
    }
  }
  return result;
}


console.log( removeDuplicate([12, 43, 23, 54, 12]));

console.log( removeDuplicate([12, 43, 43, 23, 23, 54, 12, 23]));


// 8-masala
function threeElements(arr) {
  let count = {};

  arr.forEach(n => {
    count[n] = (count[n] || 0) + 1;
  });

  return Object.keys(count)
    .filter(key => count[key] >= 3)
    .map(Number);
}

 console.log(threeElements([12, 12, 44, 54, 44, 44, 2, 22, 2, 2]));

//  9-masala
function arrayIndexSum(arr) {
  let sum = 0;

  arr.forEach((n, i) => {
    if (n % 2 === 0) sum += i;
  });

  return sum;
}


console.log(arrayIndexSum([2, 43, 53, 23, 22, 53, 88, 10]));
