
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
![Preview app](https://git.campmon.com/CMDS/cmds/blob/master/documentation/preview-app-example.png)
This app exists so that you can document and verify different permutations of a component, and share those same documented permutations to your tests.

To create previews we go into 
```/packages/button/previews/PreviewExamples.tsx```

First we want to import our code directly into the preview file

```tsx
import React, {useRef, useState, useEffect} from 'react';
import {Button} from '../src/Button';
```

1. Lets setup our controls - we have options of checkboxes, select boxes and radio buttons.

```tsx
const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        // union is a radio group
        type: 'union',
        values: [
            {
                name: 'Primary (default)',
                id: 'primary',
                default: true,
                disableRule: (exampleState: any) => {
                    return exampleState.isIconOnly === true;
                },
            },
            {
                name: 'Secondary',
                id: 'secondary',
                disableRule: (exampleState: any) => {
                    return exampleState.isIconOnly === true;
                },
            },
        ],
    },
    {
        name: 'Size',
        id: 'size',
        // union is a radio group
        type: 'union',
        values: [
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Large (default)',
                id: 'large',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        // options is a set of checkboxes
        type: 'options',
        values: [
            {
                name: 'Disabled',
                id: 'disabled',
                // we can choose to disable this rule under certain conditions
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isIconOnly === true
                    );
                },
            },
        ],
    },
];
```

2. We also want a default state to be reflected in the controls.

```tsx
    const defaultState = {
            appearance: 'primary',
            size: 'large',
    };
```

3. Lets set up where the controls will inject state into the example.

```tsx

const interactiveExample = ({controlState}) => {

    return (<Button {...{
                appearance: controlState.appearance,
                size: controlState.size,
                disabled: controlState.disabled,
                isLoading: controlState.isLoading,
                isIconOnly: controlState.isIconOnly,
            }}
        id="wat">
            Create a new campaign
        </Button>);
}
```

4. Then we can put it all together as an example:

```tsx
const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: interactiveExample,
        controlSetup: {
            // refers to 1.
            controls, 
            // refers to 2.
            defaultState
        },
        description: <p>You can add a description here for the component</p>,
        codeSample: ({controlState}) => `You can add code here such as <Button id="wat" appearance={`${controlState.appearance`}}>Create new campaign</Button>`,

    }
];

export {examples};
```

5. Now our preview might need access to some CSS that we don't necessarily want to publish with the component, so editing `Preview.css` will allow us to do anything we need for our visual setup. Such as some other component CSS files:
```scss
@import '@cmds/css-global/dist/cmds.css';
@import '@cmds/icon/dist/component.css';
@import '@cmds/spinner/dist/component.css';
```
Preview.css allows you to override any CSS provided by the preview app, in case you need to change the z-index of the sidebar for example.

### Wrapping up
Nice work! you should have a working interactive example by now. Any questions, ask in the #ui-cm channel.