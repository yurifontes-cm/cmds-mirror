const argv = require('yargs').argv;
const shell = require('shelljs');

const {tagversion} = argv;

shell.exec(`git push origin :v${tagversion}`, () => {
    console.log('pushed, now deleting.');
    shell.exec(`git tag --delete v${tagversion}`);
});
