import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Button} from '@cmds/button';
import {Modal} from '@cmds/modal';
import {Spacing} from '@cmds/spacing';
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
                name: 'Default',
                id: 'modal',
            },
            {
                name: 'Structured',
                id: 'structured',
            },
        ],
    },
    {
        name: 'Size',
        id: 'size',
        type: 'union',
        values: [
            {
                name: 'Base (width 666px)',
                id: 'base',
            },
            {
                name: 'Large',
                id: 'large',
                enableRule: (event: any, exampleState: any) => {
                    return {hasActions: true};
                },
            },
            {
                name: 'Custom (width 820px)',
                id: 'custom',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Modal actions',
                id: 'hasActions',
                disableRule: (exampleState: any) => {
                    return exampleState.size === 'large';
                },
            },
            {
                name: 'Dismissible',
                id: 'isDismissible',
            },
            {
                name: 'Dismissible outside',
                id: 'isDismissibleOutside',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [
    {
        prop: 'size',
        value: 'base',
        override: {
            width: 666,
            size: null,
        },
    },
    {
        prop: 'size',
        value: 'custom',
        override: {
            width: 820,
            size: null,
        },
    },
    {
        prop: 'isDismissible',
        value: false,
        override: {
            closeButton: false,
        },
    },
    {
        prop: 'appearance',
        value: 'structured',
        override: {
            appearance: 'structured',
        },
    },
    {
        prop: 'appearance',
        value: 'modal',
        override: {
            appearance: null,
        },
    },
    {
        prop: 'isDismissibleOutside',
        value: false,
        override: {
            isDismissibleOutside: null,
        },
    },
];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const ModalExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'modal',
        size: 'base',
        hasActions: true,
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

    const [isModalActive, setModalActive] = useState(false);

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div>
                                <Button appearance="flat-primary" id="example-modal-button" onClick={() => setModalActive(true)}>
                                    Open modal example
                                </Button>
                                {isModalActive && (
                                    <Modal
                                        id="example-modal"
                                        heading={
                                            exampleState.appearance === 'structured'
                                                ? 'A structured modal'
                                                : 'Are you sure you want to skip?'
                                        }
                                        onClose={() => setModalActive(false)}
                                        actions={
                                            exampleState.hasActions
                                                ? [
                                                      {
                                                          appearance: 'flat-primary',
                                                          text: 'Skip',
                                                          onClick: () => {
                                                              setModalActive(false);
                                                          },
                                                      },
                                                      {
                                                          appearance: 'link',
                                                          text: 'No, cancel',
                                                          onClick: () => {
                                                              setModalActive(false);
                                                          },
                                                      },
                                                  ]
                                                : undefined
                                        }
                                        {...{
                                            appearance: exampleState.appearance,
                                            size: exampleState.size,
                                            width: exampleState.size === 'custom' ? 820 : 666,
                                            isDismissibleOutside: exampleState.isDismissibleOutside,
                                            closeButton: exampleState.isDismissible === true,
                                        }}>
                                        {exampleState.appearance === 'structured' ? (
                                            <Spacing vertical="medium" horizontal="large">
                                                <Spacing between="base">
                                                    <div>
                                                        <Spacing bottom="small">
                                                            <h3 className="cmds-title">
                                                                A structured modal has a flexible content area
                                                            </h3>
                                                        </Spacing>
                                                        <p>
                                                            The structured modal has a structured footer. The header is
                                                            optional.
                                                        </p>
                                                        <p>
                                                            The content area is flexible and comes with no padding or
                                                            layout styles. This example has its own styles for the{' '}
                                                            <code>children</code> prop – including a maximum height,
                                                            padding, and the ability to scroll. You should use your own
                                                            class name; the inline styles are merely an example.
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <Spacing bottom="small">
                                                            <h3 className="cmds-title">Basic modal description</h3>
                                                        </Spacing>
                                                        <p>
                                                            A modal is a secondary window with information that catches
                                                            the attention of the user and temporarily covers the content
                                                            of the page, but is still within the context of the task.
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <Spacing bottom="small">
                                                            <h3 className="cmds-title">Maximum height</h3>
                                                        </Spacing>
                                                        <p>
                                                            The structured Modal has a maximum height value that is
                                                            based on the height of the viewport, so that the modal’s
                                                            total height does not exceed the height of the viewport, but
                                                            the content remains scrollable. This supports the minimum
                                                            viewport resolution of 1280 by 720.
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <Spacing bottom="small">
                                                            <h3 className="cmds-title">Different configurations</h3>
                                                        </Spacing>
                                                        <p>
                                                            The Modal can be built with different sizes and anatomy to
                                                            best fit the amount of content you have. It should never
                                                            completely cover the screen it belongs to.
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <Spacing bottom="small">
                                                            <h3 className="cmds-title">User interaction</h3>
                                                        </Spacing>
                                                        <p>
                                                            The Modal must be triggered by user interaction, but should
                                                            never be triggered from another modal – a modal should never
                                                            appear inside of another modal.
                                                        </p>
                                                    </div>
                                                </Spacing>
                                            </Spacing>
                                        ) : (
                                            <p>
                                                Completing these actions will help you to get a good start, and get the
                                                most out of Campaign Monitor.
                                            </p>
                                        )}
                                    </Modal>
                                )}
                            </div>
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
                hiddenProps={['hasActions', 'isDismissible']}
                name="Modal"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                alwaysRenderProps={`\n\tonClose={() => {setModalActive(false)}} ${
                    exampleState.hasActions
                        ? `\n\tactions={[
        {
            appearance: 'flat-primary',
            text: 'Skip',
            onClick: () => {
                setModalActive(false);
            },
        },
        {
            appearance: 'link',
            text: 'No, cancel',
            onClick: () => {
                setModalActive(false);
            },
        },
    ]}`
                        : ''
                }`}
                customChildProps={`${
                    exampleState.appearance === 'structured'
                        ? `<Spacing vertical="medium" horizontal="large">
        <Spacing between="base">
            <div>
                <Spacing bottom="small">
                    <h3 className="cmds-title">
                        A structured modal has a flexible content area
                    </h3>
                </Spacing>
                <p>
                    The structured modal has a structured footer. The header is
                    optional.
                </p>
                <p>
                    The content area is flexible and comes with no padding or layout
                    styles. This example has its own styles for the
                    <code>children</code> prop – including a maximum height, padding,
                    and the ability to scroll. You should use your own class name; the
                    inline styles are merely an example.
                </p>
            </div>
            <div>
                <Spacing bottom="small">
                    <h3 className="cmds-title">Basic modal description</h3>
                </Spacing>
                <p>
                    A modal is a secondary window with information that catches the
                    attention of the user and temporarily covers the content of the
                    page, but is still within the context of the task.
                </p>
            </div>
        </Spacing>
    </Spacing>`
                        : `<p>
        Completing these actions will help you to get a good start, and get the most out
        of Campaign Monitor.
    </p>`
                }`}
            />
        </div>
    );
};

export {ModalExamples};
