import React, {useRef, useState} from 'react';
import {Button} from '../src/Button';
import {AddIcon, CloseCircleIcon, HorizontalArrowIcon, ExternalLinkIcon} from '@cmds/icon';
import {staticExamples} from './StaticExamples';

const controls = [
    {
        name: 'Version',
        id: 'version',
        type: 'union',
        values: [
            {
                name: 'Current',
                id: 'current',
                default: true,
            },
            {
                name: 'Next',
                id: 'next',
            },
            {
                name: 'Legacy',
                id: 'legacy',
            },
        ],
    },
    {
        name: 'Appearance',
        id: 'appearance',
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
            {
                name: 'Link',
                id: 'link',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.size === 'small' ||
                        exampleState.size === 'full' ||
                        exampleState.isIconOnly === true ||
                        exampleState.hasIcon === true
                    );
                },
            },
            {
                name: 'Link secondary',
                id: 'link-secondary',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.size === 'small' ||
                        exampleState.size === 'full' ||
                        exampleState.isIconOnly === true ||
                        exampleState.hasIcon === true
                    );
                },
            },
            {
                name: 'Outline',
                id: 'outline',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isIconOnly === true
                    );
                },
            },
            {
                name: 'Text',
                id: 'text',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isIconOnly === true
                    );
                },
            },
        ],
    },
    {
        name: 'Size',
        id: 'size',
        type: 'union',
        values: [
            {
                name: 'Small',
                id: 'small',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary' ||
                        exampleState.isIconOnly === true ||
                        exampleState.hasIcon === true
                    );
                },
            },
            {
                name: 'Large (default)',
                id: 'large',
                default: true,
                disableRule: (exampleState: any) => {
                    return exampleState.isIconOnly === true;
                },
            },
            {
                name: 'Full',
                id: 'full',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary' ||
                        exampleState.isIconOnly === true ||
                        exampleState.hasIcon === true
                    );
                },
            },
        ],
    },
    {
        name: 'Icon',
        id: 'icon',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Left of text',
                id: 'left',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.hasIcon === true
                    );
                },
            },
            {
                name: 'Right of text',
                id: 'right',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.hasIcon === true
                    );
                },
            },
            {
                name: 'Icon only',
                id: 'iconOnly',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.hasIcon === true ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary' ||
                        exampleState.disabled === true ||
                        exampleState.isLoading === true
                    );
                },
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Disabled',
                id: 'disabled',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isIconOnly === true ||
                        exampleState.isLoading === true ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
            {
                name: 'Loading',
                id: 'isLoading',
                enableRule: (event: any, exampleState: any) => {
                    return {disabled: true};
                },
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isIconOnly === true ||
                        exampleState.size === 'small' ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
            {
                name: 'Has Icon with text (old method)',
                id: 'hasIcon',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isIconOnly === true ||
                        exampleState.size !== 'large' ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary' ||
                        exampleState.icon !== 'none'
                    );
                },
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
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
];

const controlSetup = {
    controls,
    defaultState: {
        version: 'current',
        appearance: 'primary',
        size: 'large',
        icon: 'none',
        theme: 'light',
    },
}

const interactiveExample = ({controlState}) => {

    const buttonText = (appearance: string) => {
        let btnText = '';

        switch (appearance) {
            case 'primary':
                btnText = 'Send a test campaign';
                break;
            case 'secondary':
                btnText = 'Add new field';
                break;
            default:
                btnText = 'Send a test campaign';
        }

        return btnText;
    };

    return (<Button
        {...{
                version: controlState.version,
                appearance: controlState.appearance,
                size: controlState.size,
                disabled: controlState.disabled,
                isLoading: controlState.isLoading,
                isIconOnly: controlState.isIconOnly || controlState.icon === 'iconOnly',
                theme: controlState.theme,
            }}
        id="wat"
        iconSlotLeft={controlState.icon === 'left' && <HorizontalArrowIcon size="16" />}
        iconSlotRight={controlState.icon === 'right' && <ExternalLinkIcon size="16" />}
        >
            {(controlState.isIconOnly || controlState.icon === 'iconOnly') && <CloseCircleIcon size="32" />}
            {controlState.hasIcon && <AddIcon size="16" />}
            {controlState.hasIcon && 'Manage tags'}
            {!controlState.isIconOnly &&
                controlState.icon !== 'iconOnly' &&
                !controlState.hasIcon &&
                buttonText(controlState.appearance)}
        </Button>);
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: interactiveExample,
        controlSetup,
        description: <p>The main button that is used as Call to Actions (CTAs) or form submit buttons.</p>,
        codeSample: ({controlState}) => `wat`,

    },
    ...staticExamples,
];

export {examples};
