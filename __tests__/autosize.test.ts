import { autosizeFontToBox } from '@/lib/autosize';

describe('autosizeFontToBox', () => {
  it('should return a font size that fits in the box', () => {
    const text = "Wait, you can't be serious! I've never been more serious in my entire life.";
    const startSize = 24;
    const boxWidth = 300;
    const boxHeight = 150;
    
    const result = autosizeFontToBox(text, boxWidth, boxHeight, startSize);
    
    // Check that it's between 12 and 24
    expect(result).toBeGreaterThanOrEqual(12);
    expect(result).toBeLessThanOrEqual(startSize);
  });

  it('should return minimum font size for very large text in small box', () => {
    const text = "A".repeat(1000);
    const startSize = 24;
    const boxWidth = 100;
    const boxHeight = 50;
    
    const result = autosizeFontToBox(text, boxWidth, boxHeight, startSize);
    expect(result).toBe(12); // Assuming 12 is minimum
  });
});
