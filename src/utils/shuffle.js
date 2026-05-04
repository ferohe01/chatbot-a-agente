export function shuffle(arr) {
  const result = [...arr]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function sampleN(arr, n) {
  return shuffle(arr).slice(0, n)
}

export function sampleQuestions(all, n) {
  return sampleN(all, n).map((q) => ({
    ...q,
    options: shuffle(q.options),
  }))
}
