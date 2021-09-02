import React, {Component, useState} from 'react';
import {Toast, Toaster} from '../src';
import {staticExamples} from './StaticExamples';

const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Caution (default)',
                id: 'caution',
                default: true,
            },
            {
                name: 'Success',
                id: 'success',
            },
            {
                name: 'Error',
                id: 'error',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'Attributes',
        type: 'options',
        values: [
            {
                name: 'Heading',
                id: 'hasHeading',
            },
            {
                name: 'Dismissible',
                id: 'isDismissible'
            }
        ],
    },
    {
        name: 'Composition',
        id: 'composition',
        type: 'union',
        values: [
            {
                name: 'Single',
                id: 'single',
            },
            {
                name: 'Multiple (Toaster)',
                id: 'multiple',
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

const headingText = (appearance: string) => {
    let headingTxt = '';

    switch (appearance) {
        case 'caution':
            headingTxt = 'Journey off';
            break;
        case 'success':
            headingTxt = 'Add subscribers';
            break;
        case 'error':
            headingTxt = 'Cannot duplicate campaign';
            break;
        default:
            break;
    }

    return headingTxt;
};


const appearanceContent = {
    caution: {
         children: `<p>No new subscribers will enter the journey.</p>
    <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>`,
    },
    success: {
        children: `<p>Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.</p>`,
    },
    error: {
        children: `<p>Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a></p>`,
    },
}

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'caution',
        hasHeading: false,
        composition: 'single',
        isDismissible: false,
        theme: 'light',
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <React.Fragment>
            {exampleState.composition === 'single' ? (
                <Toast
                    {...{
                        onClose: exampleState.isDismissible ? () => {
                            console.log('close it!');
                        } : undefined,
                        appearance: exampleState.appearance,
                        heading: exampleState.hasHeading && headingText(exampleState.appearance),
                        theme: exampleState.theme,
                    }}
                    id="toast-example">
                    {exampleState.appearance === 'caution' && (
                        <React.Fragment>
                            <p>No new subscribers will enter the journey.</p>
                            <p>
                                Existing subscribers will continue to move through the journey steps but no
                                emails will be sent.
                            </p>
                        </React.Fragment>
                    )}
                    {exampleState.appearance === 'success' && (
                        <React.Fragment>
                            <p>
                                Make it easy for <a href="#">people to join your list</a> from your site,
                                Facebook, or your iPad.
                            </p>
                        </React.Fragment>
                    )}
                    {exampleState.appearance === 'error' && (
                        <React.Fragment>
                            <p>
                                Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a>
                            </p>
                        </React.Fragment>
                    )}
                </Toast>
            ) : (
                <Toaster position="bottom-left">
                    {exampleState.appearance === 'caution' && (
                        <React.Fragment>
                            <Toast
                                appearance="caution"
                                id="toast-example-caution-1"
                                theme={exampleState.theme}
                            >
                                Copying ‘21 places to visit in 2021’
                            </Toast>
                            <Toast
                                theme={exampleState.theme}
                                appearance="caution"
                                id="toast-example-caution-2"
                                {...{
                                    heading: exampleState.hasHeading && headingText(exampleState.appearance),
                                    theme: exampleState.theme,
                                }}
                            >
                                <p>No new subscribers will enter the journey.</p>
                                <p>
                                    Existing subscribers will continue to move through the journey steps but no
                                    emails will be sent.
                                </p>
                            </Toast>
                        </React.Fragment>
                    )}
                    {exampleState.appearance === 'success' && (
                        <React.Fragment>
                            <Toast
                                appearance="success"
                                id="toast-example-success-1"
                                theme={exampleState.theme}
                            >
                                <p>
                                    Successfully deleted 3 campaigns and moved to <a href="#">Deleted</a>
                                </p>
                            </Toast>
                            <Toast
                                appearance="success"
                                id="toast-example-success-2"
                                {...{
                                    heading: exampleState.hasHeading && headingText(exampleState.appearance),
                                    theme: exampleState.theme,
                                }}
                            >
                                <p>
                                    Make it easy for <a href="#">people to join your list</a> from your site,
                                    Facebook, or your iPad.
                                </p>
                            </Toast>
                        </React.Fragment>
                    )}
                    {exampleState.appearance === 'error' && (
                        <React.Fragment>
                            <Toast
                                appearance="error"
                                id="toast-example-error-1"
                                {...{
                                    heading: exampleState.hasHeading && headingText(exampleState.appearance),
                                    theme: exampleState.theme
                                }}
                            >
                                <p>
                                    Can’t duplicate ‘Thanks for signing up!’ right now. <a href="#">Refresh</a>
                                </p>
                            </Toast>
                            <Toast
                                appearance="error"
                                id="toast-example-error-2"
                                {...{
                                    heading: exampleState.hasHeading && headingText(exampleState.appearance),
                                    theme: exampleState.theme,
                                }}
                            >
                                <p>
                                    Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a>
                                </p>
                            </Toast>
                        </React.Fragment>
                    )}
                </Toaster>
            )
        }
        </React.Fragment>
    );
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    ...staticExamples,
];

export {examples};
