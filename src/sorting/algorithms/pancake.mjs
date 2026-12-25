export default function pancake(AS) {
  function flip(end) {
    for (let i = 0; i < end; i++, end--) {
      AS.play(i, end);
      AS.mark(i, end);
      AS.swap(i, end);
    }
  }

  for (let end = AS.length() - 1; end > 0; end--) {
    let largest = 0;
    for (let i = 1; i <= end; i++) {
      AS.play(largest, i);
      AS.mark(largest, i);
      if (AS.gt(i, largest)) largest = i;
    }
    if (largest === end) continue;
    // Bring the maximum to the front, then flip it into place.
    flip(largest);
    flip(end);
  }
}

pancake.display = "Pancake";
pancake.stable = false;
pancake.best = "n^2";
pancake.average = "n^2";
pancake.worst = "n^2";
pancake.memory = "1";
pancake.method = "selection";
