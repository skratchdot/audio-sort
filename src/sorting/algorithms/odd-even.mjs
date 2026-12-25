export default function oddEven(AS) {
  const length = AS.length();
  let swapped;
  do {
    swapped = false;
    // Check both sets of neighbors before deciding the array is ordered.
    for (let start = 0; start < 2; start++) {
      for (let i = start; i + 1 < length; i += 2) {
        AS.play(i, i + 1);
        AS.mark(i, i + 1);
        if (AS.gt(i, i + 1)) {
          AS.swap(i, i + 1);
          swapped = true;
        }
      }
    }
  } while (swapped);
}

oddEven.display = "Odd-even";
oddEven.stable = true;
oddEven.best = "n";
oddEven.average = "n^2";
oddEven.worst = "n^2";
oddEven.memory = "1";
oddEven.method = "exchanging";
