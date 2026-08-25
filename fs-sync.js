const {readFileSync, writeFileSync} = require('fs'); //destructuring instead of using fs.readFileSync and fs.writeFileSync

const first = readFileSync('./content/first.txt', 'utf8')
const second = readFileSync('./content/second.txt', 'utf8')

writeFileSync('./content/result-sync.txt', `Result: ${first}, ${second}`, {flag: 'a'}) //flag: 'a' is used to append the data instead of overwriting it