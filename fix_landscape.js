const fs = require('fs');
let content = fs.readFileSync('app/page.tsx', 'utf8');

content = content.replace(
  '<section className="relative min-h-[100svh] w-full flex flex-col items-center overflow-hidden">',
  '<section className="relative min-h-[100svh] w-full flex flex-col items-center overflow-hidden pb-[250px]">'
);

content = content.replace(
  '<div className="z-20 flex flex-col items-center mt-[15vh] md:mt-[8vh] text-center px-4">',
  '<div className="z-20 flex flex-col items-center mt-[120px] md:mt-[140px] lg:mt-[8vh] text-center px-4">'
);

fs.writeFileSync('app/page.tsx', content);
