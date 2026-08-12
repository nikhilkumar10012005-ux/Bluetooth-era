const fs = require('fs');
let content = fs.readFileSync('app/page.tsx', 'utf8');

// Fix text size
content = content.replace(
  'className="text-[100px] sm:text-[120px] md:text-[180px] lg:text-[220px] leading-[0.85] text-[#F2F0E6] uppercase mb-4 drop-shadow-2xl"',
  'className="text-[clamp(4rem,15vw,12rem)] leading-[0.85] text-[#F2F0E6] uppercase mb-4 drop-shadow-2xl"'
);

// Fix sticky notes position
content = content.replace(
  '<div className="absolute bottom-[20%] left-[2%] md:left-[5%] z-30 hidden md:block">',
  '<div className="absolute top-[50%] md:top-[60%] lg:top-[50%] -translate-y-1/2 left-[2%] md:left-[5%] z-30 hidden md:block">'
);

content = content.replace(
  '<div className="absolute bottom-[20%] right-[2%] md:right-[5%] z-30 hidden md:block">',
  '<div className="absolute top-[50%] md:top-[60%] lg:top-[50%] -translate-y-1/2 right-[2%] md:right-[5%] z-30 hidden md:block">'
);

// Fix center text bottom position
content = content.replace(
  '<div className="absolute bottom-[28%] z-20 text-center w-full px-4 drop-shadow-xl hidden md:block">',
  '<div className="absolute bottom-[40%] lg:bottom-[28%] z-20 text-center w-full px-4 drop-shadow-xl hidden md:block">'
);

fs.writeFileSync('app/page.tsx', content);
