// Since we didn't export it in ComicCanvas directly, let's create a lib util for testing.
export const autosizeFontToBox = (text: string, boxWidth: number, boxHeight: number, startSize: number) => {
  // Mock algorithm: binary search using a dummy measureText
  let min = 12;
  let max = startSize;
  let optimal = min;

  while (min <= max) {
    let mid = Math.floor((min + max) / 2);
    // rough heuristic: 1 char is about mid*0.6 wide and mid*1.2 high
    const charsPerLine = Math.floor(boxWidth / (mid * 0.6));
    const numLines = Math.ceil(text.length / charsPerLine);
    const estimatedHeight = numLines * (mid * 1.2);

    if (estimatedHeight <= boxHeight) {
      optimal = mid;
      min = mid + 1; // Try bigger
    } else {
      max = mid - 1; // Try smaller
    }
  }
  return optimal;
};
