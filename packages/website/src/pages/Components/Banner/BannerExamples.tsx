import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Banner} from '@cmds/banner';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Resizable} from 're-resizable';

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
                name: 'Info (default)',
                id: 'info',
            },
            {
                name: 'Error',
                id: 'error',
            },
            {
                name: 'Caution',
                id: 'caution',
            },
            {
                name: 'Success',
                id: 'success',
            },
        ],
    },
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Simple',
                id: 'simple',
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
                name: 'Has Icon',
                id: 'hasIcon',
            },
        ],
    },
];

const appearanceContent: {[key: string]: any} = {
    info: {
        heading: 'Your engagement segments are being calculated',
        children:
            'It can take up to 48 hours to set up your engagement segments for the first time, but it’s usually less.',
    },
    error: {
        heading: 'Your settings can’t be saved',
        children: 'Correct the issues below and try again.',
    },
    caution: {
        heading: 'Before you can send to a list of this size, you’ll need approval',
        children:
            'You’ll be prompted to start the approval process when a campaign has been created and this list, or a similar number of subscribers, are added as recipients.',
    },
    success: {
        heading: 'Welcome to the Premier plan',
        children:
            'Thanks for upgrading! You have access to everything you’ve already been enjoying plus the features that are exclusive to Premier.',
    },
};

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const BannerExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'info',
        type: 'default',
        hasIcon: true,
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

    const bannerContent = appearanceContent[exampleState.appearance];

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isFullWidth={true}
                        componentSlot={
                            <Resizable
                                bounds="parent"
                                maxWidth="100%"
                                minWidth={400}
                                enable={{
                                    top: false,
                                    right: true,
                                    left: true,
                                    bottom: false,
                                }}
                                defaultSize={{
                                    width: '100%',
                                    height: 'auto',
                                }}>
                                <Banner
                                    {...{
                                        appearance: exampleState.appearance,
                                        type: exampleState.type,
                                        ...bannerContent,
                                        ...exampleState,
                                    }}
                                    id="wat"
                                    onClose={exampleState.isDismissible ? () => {} : undefined}
                                />
                            </Resizable>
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
                hiddenProps={['isDismissible']}
                name="Banner"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Banner} from '@cmds/banner';

const Example = () => {
    return (
        <Banner
            id="wat"${
                exampleState.hasIcon === false
                    ? `
            hasIcon={${exampleState.hasIcon}}`
                    : ''
            }${
                    exampleState.type !== 'default'
                        ? `
            type="${exampleState.type}"`
                        : ''
                }${
                    exampleState.isDismissible
                        ? `
            onClose={() => closeMe()} //write your own function`
                        : ''
                }
            appearance="${exampleState.appearance}" 
            heading="${bannerContent.heading}">
            ${bannerContent.children}
        </Banner>
    );
}

export {Example};`}
            />
        </div>
    );
};

export {BannerExamples};
