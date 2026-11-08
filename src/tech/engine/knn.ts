// "Train the Smart Robot": a real k-nearest-neighbours classifier in plain TypeScript.
// Features are 0–10 numbers, so plain Euclidean distance works without scaling.

export type Label = "A" | "B";
export type Item = { id: string; f: [number, number, number] }; // [yellowness, length, roundness]
export type Sample = Item & { label: Label };

const dist = (a: Item, b: Item) => Math.hypot(a.f[0] - b.f[0], a.f[1] - b.f[1], a.f[2] - b.f[2]);

// Majority vote of the k closest samples; a tie goes to the single closest one.
export function predict(train: Sample[], item: Item, k: number): Label {
  const near = [...train].sort((a, b) => dist(a, item) - dist(b, item) || a.id.localeCompare(b.id)).slice(0, k);
  const a = near.filter((s) => s.label === "A").length;
  const b = near.length - a;
  return a === b ? near[0].label : a > b ? "A" : "B";
}

export function accuracy(train: Sample[], data: Sample[], k: number) {
  const right = data.filter((s) => predict(train, s, k) === s.label).length;
  return { right, total: data.length, pct: Math.round((right / data.length) * 100) };
}

// Train on the student's labels, then measure on the training set and on unseen test items.
export function evaluate(items: Item[], labels: Record<string, Label>, test: Sample[], k: number) {
  const train: Sample[] = items.filter((i) => labels[i.id]).map((i) => ({ ...i, label: labels[i.id] }));
  return {
    train: accuracy(train, train, k),
    test: accuracy(train, test, k),
    predictions: test.map((t) => ({ id: t.id, predicted: predict(train, t, k), actual: t.label })),
  };
}
