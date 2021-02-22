import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Toast, Toaster} from '@cmds/toast';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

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
];

const headingText = (appearance: string) => {
    let headingText = '';

    switch (appearance) {
        case 'caution':
            headingText = 'Journey off';
            break;
        case 'success':
            headingText = 'Add subscribers';
            break;
        case 'error':
            headingText = 'Cannot duplicate campaign';
            break;
        default:
            break;
    }

    return headingText;
};

const conditionalProperties: ConditionalProperty[] = [
    {
        prop: 'appearance',
        value: 'caution',
        override: {
            children: `
            <p>No new subscribers will enter the journey.</p>
                    <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>`,
        },
    },
    {
        prop: 'appearance',
        value: 'success',
        override: {
            children: `<p>Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.</p>`,
        },
    },
    {
        prop: 'appearance',
        value: 'error',
        override: {
            children: `<p>Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a></p>`,
        },
    },
];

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
};

const mappedOptions: {[key: string]: (state: any) => void} = {};

const ToastExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'caution',
        hasHeading: false,
        composition: 'single',
        isDismissible: false,
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];

            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    console.log(exampleState, 'exampleState');

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            exampleState.composition === 'single' ? (
                                <Toast
                                    {...{
                                        onClose: exampleState.isDismissible
                                            ? () => {
                                                  console.log('close it!');
                                              }
                                            : undefined,
                                        appearance: exampleState.appearance,
                                        heading: exampleState.hasHeading && headingText(exampleState.appearance),
                                    }}
                                    id="toast-example">
                                    {exampleState.appearance === 'caution' && (
                                        <React.Fragment>
                                            <p>No new subscribers will enter the journey.</p>
                                            <p>
                                                Existing subscribers will continue to move through the journey steps but
                                                no emails will be sent.
                                            </p>
                                        </React.Fragment>
                                    )}
                                    {exampleState.appearance === 'success' && (
                                        <React.Fragment>
                                            <p>
                                                Make it easy for <a href="#">people to join your list</a> from your
                                                site, Facebook, or your iPad.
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
                                            <Toast appearance="caution" id="toast-example-caution-1">
                                                Copying ‘21 places to visit in 2021’
                                            </Toast>
                                            <Toast
                                                appearance="caution"
                                                id="toast-example-caution-2"
                                                {...{
                                                    heading:
                                                        exampleState.hasHeading && headingText(exampleState.appearance),
                                                }}>
                                                <p>No new subscribers will enter the journey.</p>
                                                <p>
                                                    Existing subscribers will continue to move through the journey steps
                                                    but no emails will be sent.
                                                </p>
                                            </Toast>
                                        </React.Fragment>
                                    )}
                                    {exampleState.appearance === 'success' && (
                                        <React.Fragment>
                                            <Toast appearance="success" id="toast-example-success-1">
                                                <p>
                                                    Successfully deleted 3 campaigns and moved to{' '}
                                                    <a href="#">Deleted</a>
                                                </p>
                                            </Toast>
                                            <Toast
                                                appearance="success"
                                                id="toast-example-success-2"
                                                {...{
                                                    heading:
                                                        exampleState.hasHeading && headingText(exampleState.appearance),
                                                }}>
                                                <p>
                                                    Make it easy for <a href="#">people to join your list</a> from your
                                                    site, Facebook, or your iPad.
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
                                                    heading:
                                                        exampleState.hasHeading && headingText(exampleState.appearance),
                                                }}>
                                                <p>
                                                    Can’t duplicate ‘Thanks for signing up!’ right now.{' '}
                                                    <a href="#">Refresh</a>
                                                </p>
                                            </Toast>
                                            <Toast
                                                appearance="error"
                                                id="toast-example-error-2"
                                                {...{
                                                    heading:
                                                        exampleState.hasHeading && headingText(exampleState.appearance),
                                                }}>
                                                <p>
                                                    Can’t duplicate ‘The Curse – Atreyu’ right now.{' '}
                                                    <a href="#">Refresh</a>
                                                </p>
                                            </Toast>
                                        </React.Fragment>
                                    )}
                                </Toaster>
                            )
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                hiddenProps={['hasHeading', 'composition', 'isDismissible']}
                name="Toast"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Toast, Toaster} from '@cmds/toast';

const Example = () => {
    return (${
        exampleState.composition === 'multiple'
            ? `
        <Toaster position="bottom-left"> ${
            exampleState.appearance === 'caution'
                ? `
            <Toast
                appearance="caution"
                id="toast-example-caution-1"
            >
                Copying ‘21 places to visit in 2021’
            </Toast>
            <Toast
                appearance="caution"
                id="toast-example-caution-2" ${
                    exampleState.hasHeading
                        ? `
                heading="${headingText(exampleState.appearance)}"`
                        : ''
                }
            >
                <p>No new subscribers will enter the journey.</p>
                <p>Existing subscribers will continue to move through the journey steps but no
                    emails will be sent.</p>
            </Toast>`
                : ''
        } ${
                  exampleState.appearance === 'success'
                      ? `
            <Toast
                appearance="success"
                id="toast-example-success-1"
            >
                <p>Successfully deleted 3 campaigns and moved to <a href="#">Deleted</a></p>
            </Toast>
            <Toast
                appearance="success"
                id="toast-example-success-2" ${
                    exampleState.hasHeading
                        ? `
                heading="${headingText(exampleState.appearance)}"`
                        : ''
                }
            >
                <p>Make it easy for <a href="#">people to join your list</a> from your site,
                    Facebook, or your iPad.</p>
            </Toast>`
                      : ''
              } ${
                  exampleState.appearance === 'error'
                      ? `\n\t<Toast
                appearance="error"
                id="toast-example-error-1" ${
                    exampleState.hasHeading
                        ? `
                heading="${headingText(exampleState.appearance)}"`
                        : ''
                }
            >
                <p>Can’t duplicate ‘Thanks for signing up!’ right now. <a href="#">Refresh</a></p>
            </Toast>
            <Toast
                appearance="error"
                id="toast-example-error-2" ${
                    exampleState.hasHeading
                        ? `
                heading="${headingText(exampleState.appearance)}"`
                        : ''
                }
            >
                <p>Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a></p>
            </Toast>`
                      : ''
              }
        </Toaster>`
            : `
        <Toast
            appearance="${exampleState.appearance}"
            id="toast-example" ${
                exampleState.hasHeading
                    ? `
            heading="${headingText(exampleState.appearance)}"`
                    : ''
            }${
                  exampleState.isDismissible
                      ? `
            onClose={() => {
                console.log('close it!');
            }}`
                      : ''
              }
        >
            ${appearanceContent[exampleState.appearance].children}
        </Toast>`
    }
    );
}

export {Example};
                `}
            />
        </div>
    );
};

export {ToastExamples};
