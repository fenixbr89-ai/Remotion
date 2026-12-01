const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport:{width:794,height:1123}});
  await p.goto('file://' + __dirname + '/guia.html', {waitUntil:'networkidle'});
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({path: __dirname + '/guia.pdf', format:'A4', printBackground:true, preferCSSPageSize:true});
  const over = await p.evaluate(() => [...document.querySelectorAll('.page')].map((pg,i)=>{const inn=pg.querySelector('.inner'); return inn && inn.scrollHeight > pg.clientHeight - 60 ? (i+1)+':'+inn.scrollHeight : null}).filter(Boolean));
  console.log('overflow', over);
  await b.close();
})();
