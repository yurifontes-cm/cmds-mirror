import chalk from 'chalk';

console.log('# Creating components');
console.log(chalk.green(`Command: npm run generate -- -c my-component`));
console.log('\n');
console.log('# Finalizing');
console.log(chalk.green(`Command: lerna bootstrap`));
console.log('\n');
console.log('# Publishing');
console.log(chalk.green(`From the package directory: yarn release:patch | release:minor | release:major | release:beta`));
