# CMDS Documentation Page

This instruction gives you a step by step guide on creating a doc page for a component.

The CMDS doc page consists of two areas:

-   menus in the left side bar
-   main content in the content area

To make a component appear in the menu, some configurations should be added in the component package file.

## Before Beginning

The component MUST BE released because the doc page will make a use of the CMDS library published in NPM. And make sure to install the latest version of the component in the [website root directory](https://git.campmon.com/CMDS/cmds/tree/master/packages/website).

```
yarn add @cmds/your-component@latest
```

If you need any help, please ask one of UI Services team member.

## Configure the Component Package

Each component contains its own `package.json`. Open up and make sure those below are added (the below example is from [Datepicker](https://git.campmon.com/CMDS/cmds/blob/master/packages/datepicker/package.json#L27)).

```
"category": "forms",
"cmds:qahook": "qa-datepicker-${id}",
"cmds:status": "stable",
"cmds:component": "datepicker",
"cmds:menuname": "Datepicker",
"cmds:shortdesc": "A Datepicker is used to allow users to select a date in the calendar.",
"cmds:imports": "Datepicker",
```

From the above example, the Datepicker component will sit under the `forms` menu as specified in the `category`.

### Note: Components with child components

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

## Create the Component Example and Component Preview

The component example lives in `website/src/ComponentExamples/Examples`. These appear in the Examples tab on the website.

The component preview lives in `website/src/ComponentExamples/ComponentPreview`. This appears in the preview box at the top of each component page.

### Add the Component Path

The path of the component needs to be added in two places:
* the Example index file located in [cmds/packages/website/src/ComponentExamples/Examples/index.tsx](https://git.campmon.com/CMDS/cmds/blob/master/packages/website/src/ComponentExamples/Examples/index.tsx)
* the Component Preview index file located in [cmds/packages/website/src/ComponentExamples/ComponentPreview/index.tsx](https://git.campmon.com/CMDS/cmds/blob/master/packages/website/src/ComponentExamples/ComponentPreview/index.tsx).

Add both `import` and `export` expressions.

### a) Create the Component Example

It's time to create the example file in `website/src/ComponentExamples/Examples`. Create a file (e.g., `DatepickerExample`) and copy and paste the code from an existing component for the boilerplate. A good example is [Datepicker](https://git.campmon.com/CMDS/cmds/blob/master/packages/website/src/ComponentExamples/Examples/DatepickerExamples.tsx)

#### Update the Boilerplate

If you copied the code from `Datepicker`, replace all of `DatepickerExamples` to your own component example name (e.g., `StatusBarExamples`).

### b) Create the Component Preview

The Component Preview lives in `website/src/ComponentExamples/ComponentPreview`. Following a similar process to creating the Component Example, copy and paste the code from an existing component and save it as `[YourNewComponent]Preview.tsx`.

This preview only has to show one example. It is a good idea to show the most commonly used one, and to have it fully functioning if possible.

## Add the CSS Path

In `App.scss` located [here](https://git.campmon.com/CMDS/cmds/blob/master/packages/website/src/App.scss), import your component CSS path.

## Run Website

Now let's run the website. In the website root directory (`cmds/packages/website/`), run `yarn` and then `yarn start`. Go to the menu you specified in the `package.json` above and you should be able to see your component there. Click the menu and you should see the content; for now it will be `Datepicker`.

## Update the Examples

If you copied the code from `Datepicker`, you will see some named function expressions. `DatepickerExamplesWrapper` is to display the component in the `Example`'s section and `DatepickerExamples` is to add the configurable options with `InteractiveExample`.

In `InteractiveExample`, you will see:

-   `defaultProps`: sets some default prop values
-   `attributesData`: sets props data and you can control the components with the updated values. A good example is `showSingleRanged`.
-   `code`: shows the `Code sample`

## What About Other Details?

All other details will be automatically filled in for you so you don't have to worry about that. If you think there is anything missing and cannot figure out how to make it working, please contact one of UI services team members.

## Any questions?

Please contact one of UI services team members (#ui-cm).
