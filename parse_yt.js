const fs = require('fs');
const html = fs.readFileSync('yt.html', 'utf8');
const match = html.match(/var ytInitialData = (.*);<\/script>/);
if (match) {
  const data = JSON.parse(match[1]);
  // Try to find playlist items
  const tabs = data.contents.twoColumnBrowseResultsRenderer.tabs;
  const items = tabs[0].tabRenderer.content.sectionListRenderer.contents[0].itemSectionRenderer.contents[0].playlistVideoListRenderer.contents;
  items.forEach(item => {
    if (item.playlistVideoRenderer) {
      console.log(item.playlistVideoRenderer.title.runs[0].text);
    }
  });
}
