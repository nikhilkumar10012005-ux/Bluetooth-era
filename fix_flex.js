const fs = require('fs');
let content = fs.readFileSync('app/page.tsx', 'utf8');
content = content.replace(
  '<div className="flex items-center gap-3 md:gap-4 flex-1">',
  '<div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">'
);
content = content.replace(
  '<div className="flex flex-col truncate">',
  '<div className="flex flex-col min-w-0">'
);
content = content.replace(
  '<div className="flex items-center gap-3 md:gap-8 justify-center flex-1">',
  '<div className="flex items-center gap-3 md:gap-8 justify-center flex-none md:flex-1">'
);
fs.writeFileSync('app/page.tsx', content);
