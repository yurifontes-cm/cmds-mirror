# CMDS - Component library
Last updated: 3 Apr 2024 💫


## Prerequisite
 * Install [node/npm](https://nodejs.org/en/)
 * Install [yarn](https://yarnpkg.com/lang/en/)

## Getting started
In the root of the repo:
```
$ yarn install
```
This installs all packages used by the repo. This will take some time on your first run, but be cached on subsequent runs.
```
$ lerna bootstrap
```
Symlinks the packages so that you don’t have to yarn install for every single package.


## Before you start any work
Read [Working in CMDS](https://git.campmon.com/CMDS/cmds/blob/master/workingincmds.md)

## Getting your workspace ready

To get started we'll use the `Button` component as our testing ground.
First go to the package:
```
cd /packages/button
```

Fire up the preview app
```
yarn start
```

For more details on working with the interactive preview app read: [Getting your workspace ready in Preview App](https://git.campmon.com/CMDS/cmds/blob/master/gettingworkspaceready.md)

#### Running tests as you change code
Jest will run tests against only code that you change.
```
yarn run test:watch
```
![Jest test](https://git.campmon.com/CMDS/cmds/blob/master/documentation/jesttest.png)

### Checking types
Check if typescript is happy. This is the command it also uses in the build to generate the typescript definition file.
```
yarn run define
```
![Typescript definition](https://git.campmon.com/CMDS/cmds/blob/master/documentation/define.png)

## Creating new components from scratch

Adoption of a new component into the library is not taken lightly, ensure that the team is aware of this and has agreed we are actually adding this to the library.

As a general rule a new component must:
- Have the majority of its use cases known
- Clearly have a need in multiple places
- Be very well fleshed out, and not be in a state of flux and indecision
- Have a solid user interface component
- Not be coupled to implementations (request logic, timeouts etc)

We have a tool for scaffolding out new components which provides a prompt
```
yarn run create
```

![yarn run create](https://git.campmon.com/CMDS/cmds/blob/master/documentation/yarnruncreate.png)
This will scaffold out all the necessary files to get started with a new component.
Includes:
- babel config
- typescript config
- a simple test
- component structure
- component css file
- changelog
- package.json setup
- preview app setup

## Adding a new export to a component package

Some examples of exports that are part of a component’s package include:
- [IconButton](https://git.campmon.com/CMDS/cmds/blob/master/packages/button/src/IconButton.tsx) (in [@cmds/button](https://git.campmon.com/CMDS/cmds/tree/master/packages/button))
- [Toaster](https://git.campmon.com/CMDS/cmds/blob/master/packages/toast/src/Toaster.tsx) (in [@cmds/toast](https://git.campmon.com/CMDS/cmds/tree/master/packages/toast))
- [Tr](https://git.campmon.com/CMDS/cmds/blob/master/packages/table/src/Tr.tsx) (in [@cmds/table](https://git.campmon.com/CMDS/cmds/tree/master/packages/table))
- [SearchInput](https://git.campmon.com/CMDS/cmds/blob/master/packages/input/src/SearchInput.tsx) (in [@cmds/input](https://git.campmon.com/CMDS/cmds/tree/master/packages/input))

To create a new export, follow the same structure for the `.tsx` and `.scss` files. You can create a separate test `.spec.js` file if you wish. Don’t forget to add the component to the `index.ts` file so it can be properly used.

#### Adding dependencies to a component
When a component must come with dependencies, we want to de-duplicate as much as possible for two reasons, one is for performance the otehr is with CSS - having 2 different versions of the same CSS file is non-optimal because you might get the version you don't want.

- Ensure that dependencies used are added to our `webpack externals` found in `build/base.js`
- Ensure that those are added as dependencies in your module
- Install the dependency to the root of the project to ensure `lerna boostrap` can do its thing.
- Check the [Javascript crew libraries](https://git.campmon.com/crews/javascript/blob/master/libraries.md) page to ensure it's one of those

![Externals](https://git.campmon.com/CMDS/cmds/blob/master/documentation/externals.png)

### Merge & Review
Some pointers on merge and review.
- You've linted and tested the typescript definition.
- Your changelog change is ready.
- Your code has had all the appropriate testing required.
- Before merge we sometimes encourage publishing an alpha version, to do that you publish an @next release. (Read on to publish to see instructions)

### Publishing
Prerequisite
 * Install [np](https://github.com/sindresorhus/np) version 3.0.4 - We use this version due to later versions not working with nexus/our network.
* Go to secret server, look in Eng and look up NPM Publish. Or just go directly with [this link](https://campmon.com/SecretServer/app/#/secret/4493/general)

```code ~/.npmrc (Node 16)```

Paste the following in the file:
```
init.author.name=<Your full name>
init.author.email=<your email prefix>@campaignmonitor.campaignmonitor
email=<your email prefix>@campaignmonitor.com
always-auth=true
_auth=<AUTH KEY GOES HERE>
package-lock=false
registry=https://nexus.dev.engr.cm/nexus/content/groups/npm-all
```

- Replace anything with my name or email prefix to yours
- Ensure you've installed np@3.0.4 globally (make sure you use npm and not yarn for this global install as it appears to matter, and also ensure you're on the LTS version of Node)

We are in the process of switching to newer node versions in Node 18+ it will look like:

```code ~/.npmrc (Node 18)```
registry=https://nexus.dev.engr.cm/nexus/content/groups/npm-all/
//nexus.dev.engr.cm/nexus/content/groups/npm-all/:_auth=<token>
//nexus.dev.engr.cm/nexus/repository/cmds-components/:_auth=<token>
//nexus.dev.engr.cm/nexus/content/groups/npm-all/:always-auth=true
//nexus.dev.engr.cm/nexus/repository/cmds-components/:always-auth=true
```
This will require us to upgrade the prepublishOnly script.


### Performing the publish
We can assume you've already had the discussion around the nature of the change, we follow semantic versioning which can be broken down to Breaking (API Change/Deletion), Minor (non-required addition, feature add on), Fix (something was expected to work this way in this version but didn't, so we're fixing it).

In the package that you want to publish

```
np
```

![NP](https://git.campmon.com/CMDS/cmds/blob/master/documentation/np-example.png)


#### Troubleshooting
Since we switched to yarn we've had the unfortunate side effect of `np` not correctly pushing tags to git, so instead of individual tags, it pushes a global version which sometimes you'll encounter a `version already exists`
We've added a script to handle this scenario
```
yarn run tagreset [versionnumber]
```
This will clean up and allow you to publish, there are no nasty side effects to this, other than the fact that git releases don't look great, but since we don't really care about the git releases at this time, this is acceptable.

#### Changelog
Once published, ensure the changelog is up to date
![Changelog](https://git.campmon.com/CMDS/cmds/blob/master/documentation/changelog.png)

## Adding a component to the website
Once your module is published, the next step is to ensure that the website is up to date.

![Website](https://git.campmon.com/CMDS/cmds/blob/master/documentation/website.png)

In order to protect the website from unintended version breakages, we have designed it so that you must install the specific package you want in the [website root directory](https://git.campmon.com/CMDS/cmds/tree/master/packages/website).

```
cd /packages/website
yarn add @cmds/whateverpackage@latest
```

### Configure component package
We try to keep meta data related to components local to the components, when it comes to displaying examples we leave this up to the website setup. Most of this data is found in the `package.json` in the components. If you are missing any of these, you might not see certain pieces of information in the documentation page.

```
  "cmds:qahook": "qa-button-${id}",
  "category": "forms",
  "cmds:status": "stable",
  "cmds:component": "button",
  "cmds:menuname": "Button",
  "cmds:shortdesc": "The main button that is used as Call to Actions (CTAs) or form submit buttons.",
  "cmds:imports": "Button, IconButton, FilterButton",
  "cmds:childcomponents": [
    "icon-button",
    "filter-button"
  ],
```

#### Note: Components with child components

Some components have child components that also need to be documented. The [Table](https://git.campmon.com/CMDS/cmds/blob/master/packages/table/package.json#L33) component is an example. The child components should be included in both `cmds:imports` and `cmds:childcomponents` as an array:

```
"cmds:imports": "Table, Tr, Th, Td",
"cmds:childcomponents": [
    "tr",
    "th",
    "td"
  ],
```

The `cmds:imports` is vital for the correct imports to be shown to the user in the website.

For the website examples to appear properly and not cause an error, you will also need to update `docs/sources.js` to import the child components. The `id` should match what appears in `cmds:childcomponents` in the `package.json`.

```
module.exports = [
    { name: 'Table', file: path.join(__dirname, '../src/Table.tsx') },
    { name: 'Tr', file: path.join(__dirname, '../src/Tr.tsx'), child: true, id: 'tr' },
    { name: 'Th', file: path.join(__dirname, '../src/Th.tsx'), child: true, id: 'th' },
    { name: 'Td', file: path.join(__dirname, '../src/Td.tsx'), child: true, id: 'td' },
];
```

### Update component documentation page

In `/packages/website/src/pages/Components` you should find some files already set up. Using Button as an example:

- `ButtonDocument.tsx`: guidelines
- `ButtonPreview.tsx`: component preview that appears in the preview box at the top of each component page
- `ButtonExamples.tsx`: component examples in the Examples tab on the website

To get the page to load, you will need to add some imports:

- In `/packages/website/src/App.js`, import the CSS, i.e. `import '@cmds/button/dist/component.css'`
- In `/packages/website/src/pages/Components/index.js`, import the appropriate document file and add it to the `componentDocumentRegister`
- In `/packages/website/src/DocumentVariables.scss`, import the DocumentedVariables for the component

Some other pieces to consider:

- If you have added custom properties, create a `customProps.js` in the component’s `docs` folder in the website so that it can be documented.
- Add a thumbnail for the component to the [thumbnail setups file](https://git.campmon.com/CMDS/cmds/blob/master/packages/website/src/pages/Overview/Browse/thumbnailSetups.tsx) so that it appears in the [Browse components page](https://cmds.campmon.com/#/overview/browse). To avoid the website build breaking, update the `NUM_COMPONENTS` value in the website’s [spec.js file](https://git.campmon.com/CMDS/cmds/blob/master/packages/website/src/website.spec.js#L31).

## Announce
Announce the updated version in the #cm-ui channel. As a general rule to reduce noise, we only announce breaking and minor changes.

![Announce](https://git.campmon.com/CMDS/cmds/blob/master/documentation/announce.png)

## Adding a new page to the website

### Create the page

Create a new `*.js` file in a folder inside `packages/website/src/pages`, in this case we’re using the example `packages/website/src/pages/UIPatterns`.

Make sure it’s properly exported (you may have to update an `index.js` file in the same folder).

### Add a route

File to update: `packages/website/src/App.js`

Add your `import` at the top of the file and then add a new route:

```
<Route exact={true} path="/ui-patterns/tables" render={() => <Tables/>} />
```

### Sidebar navigation

File to update: `packages/website/src/pages/Navigation/Navigation.js`

Add your new page to the `categoryItems` in the relevant category, for example:

```
categoryItems={[
    {to: '/ui-patterns/tables', title: 'Tables'},
]}
```
