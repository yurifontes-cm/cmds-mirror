# cmds
>cmds. Campaign monitor component library 

## Prereq
 * Install [node/npm](https://nodejs.org/en/)

## Getting started
Run it at the root of the monorepo first and then run it again on the package you want to work on
```
$ npm install
```

To develop component locally, we use storybook. Additional stories can be defined in `stories/index.js`
```
$ npm run storybook
```

## Creating a component
To create a component use this command from the root directory:
```
$ npm run generate -- -c myComponent
```

This will create a directory in `/packages` for `myComponent`
This will create a .jsx, .scss, .spec.js, and index.js file. This will also set up docs and storybook.

## Publish
To see an example of the final dist output you can run
```
$ npm run prepublish
```
The following will run a prepub.sh scripts from the root of the mono repo and generates
a dist on the subpackage folder.

Then you can follow up with this
```
$ npm version patch
```
to increment patch and then
```
$ npm publish
```
To publish individual packages.

Avoid lerna publish as it will try to publish all the packages.


## Documentation
There is a package `website` in this repo which has a script that uses react-docgen to traverse through all the packages directory to find all the doc files under `packages/{mypackage}/docs/`. This will output a `docs.js` json data which is then used to populate the cmds doc website.

