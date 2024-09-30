import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Box} from '@cmds/box';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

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
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Enclosed',
                id: 'enclosed',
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
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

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
                <Button id="create" onClick={() => {}} appearance="flat-primary">Create campaign</Button>
            </Spacing>`,
    },
};

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: { [key: string]: (state: any) => void } = {};

const LightContent = () => {
    return (
        <React.Fragment>
            <h2 className="cmds-heading-sub-title">Send your first email</h2>
            <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            <Button id="create" onClick={() => { }} appearance="flat-primary">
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

const BoxExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'light',
        spacing: 'medium',
        isDismissible: false,
        type: 'default',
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

    const boxChildren = appearanceContent[exampleState.appearance];

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        componentSlot={
                            <div style={{width: '100%'}}>
                                <Box
                                    id="example-box"
                                    {...{
                                        appearance: exampleState.appearance,
                                        spacing: exampleState.spacing,
                                        topSpacing: exampleState.topSpacing,
                                        rightSpacing: exampleState.rightSpacing,
                                        bottomSpacing: exampleState.bottomSpacing,
                                        leftSpacing: exampleState.leftSpacing,
                                        type: exampleState.type,
                                    }}
                                    onClose={exampleState.isDismissible ? () => { } : undefined}>
                                    <Spacing between="base">
                                        {exampleState.appearance === 'light' ? <LightContent /> : <DarkContent />}
                                    </Spacing>
                                </Box>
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
                hiddenProps={['isDismissible']}
                name="Box"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Box} from '@cmds/box';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';

const Example = () => {
    const [isActive, setActive] = useState(true);

    return (
        <Box
            id="example-box"
            spacing="${exampleState.spacing}" // specific top/left/bottom/right override this ${exampleState.topSpacing !== undefined
                        ? `
            topSpacing="${exampleState.topSpacing}"`
                        : ``
                    }${exampleState.bottomSpacing !== undefined
                        ? `
            bottomSpacing="${exampleState.bottomSpacing}"`
                        : ``
                    }${exampleState.leftSpacing !== undefined
                        ? `
            leftSpacing="${exampleState.leftSpacing}"`
                        : ``
                    }${exampleState.rightSpacing !== undefined
                        ? `
            rightSpacing="${exampleState.rightSpacing}"`
                        : ``
                    }
            appearance="${exampleState.appearance}"${exampleState.isDismissible
                        ? `
            onClose={() => {setActive(!isActive)}} // use a hook`
                        : ''
                    }
        >
            ${boxChildren.children}
        </Box>
    );
}

export {Example};`}
            />
        </div>
    );
};

export {BoxExamples};
