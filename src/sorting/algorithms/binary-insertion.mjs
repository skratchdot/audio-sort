export default function binaryInsertion(AS) {
  for (let i = 1; i < AS.length(); i++) {
    let left = 0;
    let right = i;
    // Insert after equal keys to preserve their original order.
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      AS.play(mid, i);
      AS.mark(mid, i);
      if (AS.gt(mid, i)) right = mid;
      else left = mid + 1;
    }
    for (let j = i; j > left; j--) {
      AS.play(j - 1, j);
      AS.mark(j - 1, j);
      AS.swap(j - 1, j);
    }
  }
}

binaryInsertion.display = "Binary insertion";
binaryInsertion.stable = true;
binaryInsertion.best = "nlogn";
binaryInsertion.average = "n^2";
binaryInsertion.worst = "n^2";
binaryInsertion.memory = "1";
binaryInsertion.method = "insertion";
