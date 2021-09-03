import React, {PureComponent} from 'react';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Box} from '../src/index';
import {staticExamples} from './StaticExamples';

const sizeValues = [
    {
        name: 'None',
        id: 'none',
    },
    {
        name: 'Tiny',
        id: 'tiny',
    },
    {
        name: 'Small',
        id: 'small',
    },
    {
        name: 'Base',
        id: 'base',
    },
    {
        name: 'Medium',
        id: 'medium',
    },
    {
        name: 'Large',
        id: 'large',
    },
    {
        name: 'X-large',
        id: 'x-large',
    },
    {
        name: 'XX-large',
        id: 'xx-large',
    },
];

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Light (default)',
                id: 'light',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Dismissible',
                id: 'isDismissible',
            },
        ],
    },
    {
        name: 'Inside spacing',
        id: 'spacing',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Top spacing',
        id: 'topSpacing',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Right spacing',
        id: 'rightSpacing',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Bottom spacing',
        id: 'bottomSpacing',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Left spacing',
        id: 'leftSpacing',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'Light (default)',
                id: 'lighttheme',
            },
            {
                name: 'Dark',
                id: 'darktheme',
            },
        ],
    },
];


const appearanceContent = {
    dark: {
        children: `<Spacing between="base">
            <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
            <p>To complete the sign-up process, click the link in the email we sent you.</p>
        </Spacing>`,
        },
    light: {
        children: `<Spacing between="base">
            <h2 className="cmds-heading-sub-title">Send your first email</h2>
            <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            <Button id="create" onClick={() => {}} appearance="primary">Create campaign</Button>
        </Spacing>`,
    },
}

const LightContent = () => {
    return (
        <React.Fragment>
            <h2 className="cmds-heading-sub-title">Send your first email</h2>
            <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            <Button id="create" onClick={() => {}} appearance="primary">
                Create campaign
            </Button>
        </React.Fragment>
    );
};

const DarkContent = () => {
    return (
        <React.Fragment>
            <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
            <p>To complete the sign-up process, click the link in the email we sent you.</p>
        </React.Fragment>
    );
};

const interactiveBox = ({controlState: exampleState}) => {
    return (
        <Box
            {...{
                appearance: exampleState.appearance,
                spacing: exampleState.spacing,
                topSpacing: exampleState.topSpacing,
                rightSpacing: exampleState.rightSpacing,
                bottomSpacing: exampleState.bottomSpacing,
                leftSpacing: exampleState.leftSpacing,
                theme: exampleState.theme
            }}
            onClose={exampleState.isDismissible ? () => {} : undefined}>
            <Spacing between="base">
                {exampleState.appearance === 'light' ? <LightContent /> : <DarkContent />}
            </Spacing>
        </Box>
    )
}

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'light',
        spacing: 'medium',
        isDismissible: false,
        theme: 'lighttheme',
    }
}

export const examples = [

    {
        name: 'Interactive',
        category: 'Interactive',
        component: interactiveBox,
        controlSetup,
        codeSample: ({controlState}) => {

            const exampleState = controlState;

            const boxChildren = appearanceContent[exampleState.appearance];

            return `<Box${exampleState.spacing !== 'medium' ? `
    spacing="${exampleState.spacing}" // specific top/left/bottom/right override this` : ``}${exampleState.topSpacing !== undefined ? `
    topSpacing="${exampleState.topSpacing}"` : ``}${exampleState.bottomSpacing !== undefined ? `
    bottomSpacing="${exampleState.bottomSpacing}"` : ``}${exampleState.leftSpacing !== undefined ? `
    leftSpacing="${exampleState.leftSpacing}"` : ``}${exampleState.rightSpacing !== undefined ? `
    rightSpacing="${exampleState.rightSpacing}"` : ``}
    appearance="${exampleState.appearance}"${exampleState.isDismissible ? `
    onClose={() => {setActive(!isActive)}} // use a hook` : ''
                }
    >
        ${boxChildren.children}
    </Box>`;
        },
    },
    ...staticExamples,
];
