# cmds-proto
>cmds-proto. A prototype for cmds comp library in a monorepo. 

## Prereq
 * Install [node/npm](https://nodejs.org/en/)

## Getting started
Run it at the root of the monorepo first and then run it again on the package you want to work on
```
$ npm install
```

To develop component locally, you may use storybook
```
$ npm run storybook
```

If it's a new project and doesn't have storybook setup you can get it yourself
```
$ npm -i -g storybook-cli
```
```
$ getstorybook
```

## Publish
To see an example of the final dist output you can run
```
$ npm run prepublish
```
The following will run a prepub.sh scripts from the root of the mono repo and generates
a dist on the subpackage folder.

Then you can follow up with this
```
$ lerna publish
```
To publish

Pick either major, minor, patch and you're done!

## Documentation
There is a package `website` in this repo which has a script that uses react-docgen to traverse through all the packages directory to find all the doc files under `packages/{mypackage}/docs/`. This will output a `docs.js` json data which is then used to populate the cmds doc website.

