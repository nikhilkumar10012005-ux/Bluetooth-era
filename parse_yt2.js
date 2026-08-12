const fs = require('fs');
const html = fs.readFileSync('yt.html', 'utf8');
const regex = /"playlistVideoRenderer":\{"videoId":"[^"]+","thumbnail":\{.*?\},"title":\{"runs":\[\{"text":"(.*?)"\}\]/g;
let match;
while ((match = regex.exec(html)) !== null) {
  console.log(match[1]);
}
