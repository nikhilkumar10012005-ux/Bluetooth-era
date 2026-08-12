const fs = require('fs');
let content = fs.readFileSync('app/page.tsx', 'utf8');
content = content.replace(
  '        <div className="absolute bottom-6 md:bottom-12 w-full max-w-4xl px-4 z-40 left-1/2 -translate-x-1/2 flex flex-col gap-3">',
  '        <div className="fixed bottom-6 md:bottom-12 w-full max-w-4xl px-4 z-40 left-1/2 -translate-x-1/2 flex flex-col gap-3">'
);
fs.writeFileSync('app/page.tsx', content);
