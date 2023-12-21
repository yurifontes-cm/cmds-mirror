
const VERSION = process.env.npm_package_version;

const NAME = process.env.npm_package_name;

if (NAME === '@cmds/icon') {
    console.log('You are local!')
} else {
    console.log(`You have installed the Icon component! ${VERSION}`);
}


