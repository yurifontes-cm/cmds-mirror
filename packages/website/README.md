# CMDS Documentation Page

This instruction gives you a step by step guide on creating a doc page for a component.

The CMDS doc page consists of two areas:

-   menus in the left side bar
-   main content in the content area

To make a component appear in the menu, some configurations should be added in the component package file.

## Before Beginning

The component must be released because the doc page will make a use of the CMDS library published in NPM. If you need any help, please ask one of UI Services team member.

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

## Add the Component Path

The path of the component needs to be added in the Example index file located in [cmds/packages/website/src/ComponentExamples/Examples/index.tsx](https://git.campmon.com/CMDS/cmds/blob/master/packages/website/src/ComponentExamples/Examples/index.tsx).

Add both `import` and `export` expressions.

## Create the Component Example

It's time to create the example file. In the same directory as `index.tsx`, create a file (e.g., `DatepickerExample`) and copy and paste the code from the existing component for the boilerplate. A good example is [Datepicker](https://git.campmon.com/CMDS/cmds/blob/master/packages/website/src/ComponentExamples/Examples/DatepickerExamples.tsx)

## Update the Boilerplate

If you copied the code from `Datepicker`, replace all of `DatepickerExamples` to your own component example name (e.g., `StatusBarExamples`).

## Add the CSS Path

In `App.scss` located [here](https://git.campmon.com/CMDS/cmds/blob/master/packages/website/src/App.scss), import your component CSS path.

## Run Website

Now let's run the website. In the website root directory (`cmds/packages/website/`), run `yarn start`. Go to the menu you specified in the `package.json` above and you should be able to see your component there. Click the menu and you should see the content; for now it will be `Datepicker`.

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
