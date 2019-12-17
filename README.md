# CMDS - Component library
Last updated: 12 Dec 2019

## Prerequisite
 * Install [node/npm](https://nodejs.org/en/)
 * Install [yarn](https://yarnpkg.com/lang/en/)

## Getting started
In the root of the repo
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
![Preview app](https://git.campmon.com/raw/CMDS/cmds/master/documentation/preview-app-example.png?token=AAAAbRQlLpoVK3ML1fnvb9i3_n8h5cBEks5d-rENwA%3D%3D)
This app exists so that you can document and verify different permutations of a component, and share those same documented permutations to your tests.

To create previews we go into 
```/packages/button/previews/PreviewExamples.tsx```

We might make a preview for a loading secondary button

```tsx
export const isLoadingSecondary = () => (
    <Button id="secondaryLoading" appearance="secondary" isLoading={true}>
        Hello Button
    </Button>
);
```
We'd then add it to the examples array.

```tsx
const examples = [
 {
        name: 'Loading secondary', // name in the menu
        category: 'Loading', // menu category
        component: isLoadingSecondary // component
  },
];
```
Now our preview might need access to some CSS that we don't necessarily want to publish with the component, so editing `Preview.css` will allow us to do anything we need for our visual setup. Such as some other component CSS files:
```scss
@import '@cmds/css-global/dist/cmds.css';
@import '@cmds/icon/dist/component.css';
@import '@cmds/spinner/dist/component.css';
```

### Reusing our preview setup in our testing spec file
Remember how we exported `isLoadingSecondary` in our preview file? We can now import that into our `Button.spec.js` file.

```tsx
import {isLoadingSecondary} from '../preview/PreviewExamples';
```
and then use it in our assertions
```tsx
describe('Button component', () => {
    it('should render Spinner and be disabled if `isLoading`', () => {
        const wrapper = mount(<isLoadingSecondary />);

        expect(wrapper.find('.cmds-spinner').length).toEqual(1);
        expect(wrapper.find('.is-disabled').length).toEqual(1);
        expect(wrapper.find('button[disabled]').length).toEqual(1);
    });
});
```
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
 * Install [np](https://github.com/sindresorhus/np) version 2.17.0 - We use this version due to later versions not working with nexus/our network.
* Have setup with the correct permissions in `npmconfig` - look on secret server.

### Performing the publish
We can assume you've already had the discussion around the nature of the change, we follow semantic versioning which can be broken down to Breaking (API Change/Deletion), Minor (non-required addition, feature add on), Fix (something was expected to work this way in this version but didn't, so we're fixing it).

In the package that you want to publish

```
np
```

![NP](https://git.campmon.com/CMDS/cmds/blob/master/documentation/np-example.png)


#### Troubleshooting
Since we switched to yarn we've had the unforunate side effect of `np` not correctly pushing tags to git, so instead of individual tags, it pushes a global version which sometimes you'll encounter a `version already exists`
We've added a script to handle this scenario
```
yarn run tagreset [versionnumber]
```
This will clean up and allow you to publish, there are no nasty side effects to this, other than the fact that git releases don't look great, but since we don't really care about the git releases at this time, this is acceptable.

#### Changelog
Once published, ensure the changelog is up to date
![Changelog](https://git.campmon.com/CMDS/cmds/blob/master/documentation/changelog.png)

## Adding to the website
Once your module is published, the next step is to ensure that the website is up to date.

![Website](https://git.campmon.com/CMDS/cmds/blob/master/documentation/website.png)

In order to protect the website from unintended version breakages, we have designed it so that you must install the specific package you want in the website.

```
cd /packages/website
yarn add @cmds/whateverpackage@latest
```

We then either add or modify the examples file related to the component.

#### Helpful files to know about:
- Component examples are found in a directory like: `src/ComponentExamples/Examples/ButtonExamples.tsx`
- The intro previews to each component are found in a directory like: `src/ComponentExamples/ComponentPreview/ButtonPreview.tsx`
- The Guidelines are found in a directory like: `src/ComponentExamples/Guidelines/ButtonGuidelines.tsx`
- To register a new component to the examples register you add it to: `src/ComponentExamples/Examples/index.tsx`

#### Help! my component isn't opening the correct category in the sidebar!
To ensure that it's correctly matching go to `src/components/Sidebar` and check in any of the `routes.js` files

### Other useful information for display
We try to keep meta data related to components local to the components, when it comes to displaying examples we leave this up to the website setup. Most of this data is found in the `package.json` in the components.

These are fields found in the `Button` package.json
- "cmds:qahook": "qa-button-${id}",
- "category": "forms",
-  "cmds:status": "stable",
- "cmds:component": "button",
- "cmds:menuname": "Button",
- "cmds:shortdesc": "The main button that is used as Call to Actions (CTAs) or form submit buttons.",

## Announce
Announce the updated version in the #ui-cm channel. As a general rule to reduce noise, we only announce breaking and minor changes.

![Announce](https://git.campmon.com/CMDS/cmds/blob/master/documentation/announce.png)




