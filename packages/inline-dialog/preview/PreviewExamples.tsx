import React, {useState, useEffect} from 'react';

const MyWorkingComponent = () => <div>This definitely works</div>;

const examples = [
    {
        name: 'Default',
        category: 'Uncontrolled',
        component: MyWorkingComponent,
    },
    {
        name: 'Close on click',
        category: 'Uncontrolled',
        component: MyWorkingComponent,
    },
    {
        name: 'Default',
        category: 'Props controlled',
        component: MyWorkingComponent,
    },
    {
        name: 'w/out focusable elements',
        category: 'Props controlled',
        component: MyWorkingComponent,
    },
    {
        name: 'Default',
        category: 'Viewport detection',
        component: MyWorkingComponent,
    },
    {
        name: 'Dependent on prop change',
        category: 'Viewport detection',
        component: MyWorkingComponent,
    },
];

export {examples};
