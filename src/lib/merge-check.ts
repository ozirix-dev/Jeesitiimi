export function mergeCheck(value: string) {
  const match = /^start=(\d\d:\d\d) \| gate=([A-Z])$/.exec(value);
  if (!match) return "format";
  if (match[1] !== "10:30") return match[2] === "B" ? "time" : "both";
  return match[2] === "B" ? "correct" : "gate";
}
