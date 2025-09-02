import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Box} from '../src/index';
import './Preview.css';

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
                name: 'Default',
                id: 'appearance-default',
            },
            {
                name: 'Tinted',
                id: 'appearance-tinted',
            },
        ],
    },
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Default (bordered)',
                id: 'type-default',
            },
            {
                name: 'Enclosed',
                id: 'type-enclosed',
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
            {
                name: 'Custom properties',
                id: 'hasCustomProps',
            },
        ],
    },
    {
        name: 'Border style',
        id: 'borderStyle',
        type: 'union',
        values: [
            {
                name: 'Primary',
                id: 'primary',
            },
            {
                name: 'Secondary',
                id: 'secondary',
            },
        ],
    },
    {
        name: 'Custom boxes',
        id: 'custom',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Row card',
                id: 'row-card',
            },
            {
                name: 'Checklist',
                id: 'checklist',
            },
            {
                name: 'Checklist (dark)',
                id: 'checklist-dark',
            },
            {
                name: 'Report snapshot',
                id: 'snapshot',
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
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Dark',
                id: 'theme-dark',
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
            <Button id="create" onClick={() => {}} appearance="flat-primary">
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

    const {type, appearance, borderStyle} = exampleState;
    const appearanceOption = appearance.split('-').slice(-1);
    const typeOption = type.split('-').slice(-1);

    return (
        <div
            className={classNames({
            'c-preview': true,
            'c-preview--theme-dark': exampleState.theme === 'theme-dark',
            'c-preview--has-custom-properties': exampleState.hasCustomProps,
            [`c-preview--custom-box-${exampleState.custom}`]: exampleState.custom !== 'none',
            [`c-preview--type-${exampleState.type}`]: exampleState.type === 'enclosed',
            [`c-preview--appearance-${exampleState.appearance}`]: exampleState.appearance,
        })}>
            <p>To complete the sign-up process, click the link in the email we sent you.</p>
            <Box
                id="interactive-example-box"
                {...{
                    appearance: appearanceOption,
                    borderStyle,
                    type: typeOption,
                    spacing: exampleState.spacing,
                    topSpacing: exampleState.topSpacing,
                    rightSpacing: exampleState.rightSpacing,
                    bottomSpacing: exampleState.bottomSpacing,
                    leftSpacing: exampleState.leftSpacing,
                }}
                onClose={exampleState.isDismissible ? () => {} : undefined}>
                <Spacing between="base">
                    {exampleState.appearance === 'light' ? <LightContent /> : <DarkContent />}
                </Spacing>
            </Box>
            <p>To complete the sign-up process, click the link in the email we sent you.</p>
        </div>
    )
}

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'appearance-default',
        spacing: 'medium',
        isDismissible: false,
        custom: 'none',
        type: 'type-default',
    },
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

            return `<Box
    id="interactive-example-box"${exampleState.spacing !== 'medium' ? `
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
];
