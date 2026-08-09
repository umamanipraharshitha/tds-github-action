const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  let grandTotal = 0;

  for (let seed = 31; seed <= 40; seed++) {
    const url = `https://sanand0.github.io/tds-data/seed-${seed}.html`;
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 10000 });
      
      const numbers = await page.$$eval('table td, table th', cells => {
        let nums = [];
        cells.forEach(cell => {
          const text = cell.textContent.trim();
          const matches = text.match(/[-+]?\d*\.\d+|\d+/g);
          if (matches) {
            matches.forEach(m => {
              const val = parseFloat(m);
              if (!isNaN(val)) nums.push(val);
            });
          }
        });
        return nums;
      });

      const seedSum = numbers.reduce((acc, curr) => acc + curr, 0);
      console.log(`Seed ${seed} sum: ${seedSum}`);
      grandTotal += seedSum;
    } catch (err) {
      console.error(`Error processing seed ${seed}:`, err.message);
    }
  }

  console.log(`GRAND TOTAL SUM: ${grandTotal}`);
  await browser.close();
})();
