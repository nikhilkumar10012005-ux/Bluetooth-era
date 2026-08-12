const fs = require('fs');
const html = fs.readFileSync('ytm.html', 'utf8');
const match = html.match(/var initialData = (.*);<\/script>/) || html.match(/window\["ytInitialData"\] = (.*);<\/script>/);
if (match) {
  const obj = JSON.parse(match[1]);
  fs.writeFileSync('data.json', JSON.stringify(obj, null, 2));
  console.log("data.json written");
}
