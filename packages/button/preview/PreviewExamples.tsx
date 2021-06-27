import React, {useRef, useState} from 'react';
import {Button} from '../src/Button';
import {AddIcon, CloseCircleIcon, HorizontalArrowIcon, ThumbnailIcon, ListIcon} from '@cmds/icon';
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
                name: 'Has Icon with text',
                id: 'hasIcon',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isIconOnly === true ||
                        exampleState.size !== 'large' ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
            {
                name: 'Icon button',
                id: 'isIconOnly',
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
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'primary',
        size: 'large',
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
                isIconOnly: controlState.isIconOnly,
            }}
        id="wat">
            {controlState.isIconOnly && <CloseCircleIcon size="32" />}
            {controlState.hasIcon && <AddIcon size="16" />}
            {controlState.hasIcon && 'Manage tags'}
            {!controlState.isIconOnly &&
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
        description: <p>Hey hows it going</p>,
        codeSample: ({controlState}) => `wat`,

    },
    ...staticExamples,
];

export {examples};
