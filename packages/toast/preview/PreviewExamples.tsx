import React, {Component, useState} from 'react';
import {Toast, Toaster} from '../src';
import {addToastExample} from './AddToastExample';

const controls = [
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
        name: 'Toaster position',
        hideGroup: (exampleState) => {
            return exampleState.composition === 'single'
        },
        id: 'position',
        type: 'union',
        values: [
            {
                name: 'Bottom right',
                id: 'bottom-right',
            },
            {
                name: 'Bottom left',
                id: 'bottom-left',
            },
            {
                name: 'Top left',
                id: 'top-left',
            },
            {
                name: 'Top right',
                id: 'top-right',
            },
        ],
    },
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
                id: 'isDismissible',
            },
        ],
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
        composition: 'single',
        position: 'bottom-left',
        appearance: 'caution',
        hasHeading: false,
        isDismissible: false,
        theme: 'theme-none',
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    const toastContent = {
        'caution':
            <React.Fragment>
                <p>No new subscribers will enter the journey.</p>
                <p>
                    Existing subscribers will continue to move through the journey steps but no
                    emails will be sent.
                </p>
            </React.Fragment>,
        'success':
            <React.Fragment>
                <p>
                    Make it easy for <a href="#">people to join your list</a> from your site,
                    Facebook, or your iPad.
                </p>
            </React.Fragment>,
        'error':
            <React.Fragment>
                <p>
                    Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a>
                </p>
            </React.Fragment>,
    }

    const SingleToastExample = () => (
        <Toast
            {...{
                onClose: exampleState.isDismissible ? () => {
                    console.log('close it!');
                } : undefined,
                appearance: exampleState.appearance,
                heading: exampleState.hasHeading && headingText(exampleState.appearance),
            }}
            id="toast-example">
            {toastContent[exampleState.appearance]}
        </Toast>
    );

    const toasterToast = {
        'caution':
            <React.Fragment>
                <Toast
                    appearance="caution"
                    id="toast-example-caution-1"
                    onClose={exampleState.isDismissible ? () => console.log('close it!') : undefined}
                >
                    Copying ‘21 places to visit in 2021’
                </Toast>
                <Toast
                    appearance="caution"
                    id="toast-example-caution-2"
                    onClose={exampleState.isDismissible ? () => console.log('close it!') : undefined}
                    {...{
                        heading: exampleState.hasHeading && headingText(exampleState.appearance),
                    }}
                >
                    <p>No new subscribers will enter the journey.</p>
                    <p>
                        Existing subscribers will continue to move through the journey steps but no
                        emails will be sent.
                    </p>
                </Toast>
            </React.Fragment>,
        'success':
            <React.Fragment>
                <Toast
                    appearance="success"
                    id="toast-example-success-1"
                    onClose={exampleState.isDismissible ? () => console.log('close it!') : undefined}
                >
                    <p>
                        Successfully deleted 3 campaigns and moved to <a href="#">Deleted</a>
                    </p>
                </Toast>
                <Toast
                    appearance="success"
                    id="toast-example-success-2"
                    onClose={exampleState.isDismissible ? () => console.log('close it!') : undefined}
                    {...{
                        heading: exampleState.hasHeading && headingText(exampleState.appearance),
                    }}
                >
                    <p>
                        Make it easy for <a href="#">people to join your list</a> from your site,
                        Facebook, or your iPad.
                    </p>
                </Toast>
            </React.Fragment>,
        'error':
            <React.Fragment>
                <Toast
                    appearance="error"
                    id="toast-example-error-1"
                    onClose={exampleState.isDismissible ? () => console.log('close it!') : undefined}
                    {...{
                        heading: exampleState.hasHeading && headingText(exampleState.appearance),
                    }}
                >
                    <p>
                        Can’t duplicate ‘Thanks for signing up!’ right now. <a href="#">Refresh</a>
                    </p>
                </Toast>
                <Toast
                    appearance="error"
                    id="toast-example-error-2"
                    onClose={exampleState.isDismissible ? () => console.log('close it!') : undefined}
                    {...{
                        heading: exampleState.hasHeading && headingText(exampleState.appearance),
                    }}
                >
                    <p>
                        Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a>
                    </p>
                </Toast>
            </React.Fragment>,
    }

    const ToasterExample = () => (
        <Toaster position={exampleState.position}>
            {toasterToast[exampleState.appearance]}
        </Toaster>
    );

    const showToastExample = {
        'single': <SingleToastExample />,
        'multiple': <ToasterExample />,
    }

    return (
        <div className={exampleState.theme === 'dark' && 'c-preview-toast-dark-theme'}>
            {showToastExample[exampleState.composition]}
        </div>
    );
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    ...addToastExample,
];

export {examples};
