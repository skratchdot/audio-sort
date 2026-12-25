export default function threeWayQuick(AS) {
  function sort(left, right) {
    while (left < right) {
      const pivot = AS.get(Math.floor((left + right) / 2));
      let lower = left;
      let upper = right;
      let i = left;
      // The unclassified region is [i, upper]. Equal keys stay in the middle.
      while (i <= upper) {
        AS.play(i, pivot);
        AS.mark(i, pivot);
        if (AS.lt(i, pivot)) {
          if (i !== lower) AS.swap(i, lower);
          lower++;
          i++;
        } else if (AS.gt(i, pivot)) {
          if (i !== upper) AS.swap(i, upper);
          upper--;
        } else {
          i++;
        }
      }

      // Recurse only on the smaller side to bound the stack depth.
      if (lower - left < right - upper) {
        sort(left, lower - 1);
        left = upper + 1;
      } else {
        sort(upper + 1, right);
        right = lower - 1;
      }
    }
  }

  sort(0, AS.length() - 1);
}

threeWayQuick.display = "Three-way quick";
threeWayQuick.stable = false;
threeWayQuick.best = "n";
threeWayQuick.average = "nlogn";
threeWayQuick.worst = "n^2";
threeWayQuick.memory = "logn";
threeWayQuick.method = "partitioning";
