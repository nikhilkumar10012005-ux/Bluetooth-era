const fs = require('fs');
let content = fs.readFileSync('app/page.tsx', 'utf8');

content = content.replace(
  '<div className="flex items-center gap-3 md:gap-8 justify-center flex-none md:flex-1">',
  '<div className="flex items-center gap-4 md:gap-6 justify-center flex-none shrink-0">'
);

content = content.replace(
  '<div className="flex-1 flex justify-end items-center gap-6 hidden md:flex">',
  '<div className="flex-1 flex justify-end items-center gap-4 hidden md:flex min-w-0">'
);

fs.writeFileSync('app/page.tsx', content);
