export default function shell(AS) {
  const length = AS.length();
  // Shell's original gaps halve down to a final insertion pass at gap 1.
  for (let gap = Math.floor(length / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < length; i++) {
      for (let j = i; j >= gap; j -= gap) {
        AS.play(j - gap, j);
        AS.mark(j - gap, j);
        if (!AS.gt(j - gap, j)) break;
        AS.swap(j - gap, j);
      }
    }
  }
}

shell.display = "Shell";
shell.stable = false;
shell.best = "nlogn";
// Conservative upper bound for the halving sequence.
shell.average = "n^2";
shell.worst = "n^2";
shell.memory = "1";
shell.method = "insertion";
