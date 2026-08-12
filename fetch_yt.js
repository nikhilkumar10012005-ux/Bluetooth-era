const https = require('https');
https.get('https://www.youtube.com/playlist?list=PLX_rhd9gsJXeJS2JWZwqstGAM-_S8efpA', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const titles = [...data.matchAll(/"title":\{"runs":\[\{"text":"(.*?)"\}/g)].map(m => m[1]);
    console.log(titles.slice(0, 20));
  });
});
