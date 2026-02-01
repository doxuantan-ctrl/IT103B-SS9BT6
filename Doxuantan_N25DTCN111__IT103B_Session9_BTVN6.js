function isArithmeticSequence(arr) {
    if (arr.length < 2) return true;

    let diff = arr[1] - arr[0];

    for (let i = 1; i < arr.length - 1; i++) {
        if (arr[i + 1] - arr[i] !== diff) {
            return false;
        }
    }

    return true;
}
console.log(isArithmeticSequence([2, 4, 6, 8]));     // true
console.log(isArithmeticSequence([5, 10, 15, 20])); // true
console.log(isArithmeticSequence([1, 3, 6, 9]));    // false
console.log(isArithmeticSequence([7]));             // true
