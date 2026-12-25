export default function bitonic(AS) {
  function merge(start, length, ascending) {
    if (length < 2) return;
    // The largest power of two below length also handles uneven runs.
    let gap = 1;
    while (gap * 2 < length) gap *= 2;
    for (let i = start; i + gap < start + length; i++) {
      AS.play(i, i + gap);
      AS.mark(i, i + gap);
      if (ascending ? AS.gt(i, i + gap) : AS.lt(i, i + gap)) {
        AS.swap(i, i + gap);
      }
    }
    merge(start, gap, ascending);
    merge(start + gap, length - gap, ascending);
  }

  function sort(start, length, ascending) {
    if (length < 2) return;
    const half = Math.floor(length / 2);
    sort(start, half, !ascending);
    sort(start + half, length - half, ascending);
    merge(start, length, ascending);
  }

  sort(0, AS.length(), true);
}

bitonic.display = "Bitonic";
bitonic.stable = false;
bitonic.best = "n log² n";
bitonic.average = "n log² n";
bitonic.worst = "n log² n";
bitonic.memory = "logn";
bitonic.method = "network";
