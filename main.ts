const fs = require('fs');
const [file] = fs.readdirSync('/input');
fs.writeFileSync(
  '/output/' + file.slice(0, -3) + '.out',
  fs.readFileSync('/input/' + file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1')
);
