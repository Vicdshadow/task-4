function minmax(a, b, c, d, e) {
  let arr = [a, b, c, d, e];
  return {
    min: Math.min(...arr),
    max: Math.max(...arr),
  };
}
