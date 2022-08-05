import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Select} from '@cmds/select';
import {Input} from '@cmds/input';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import './SpacingDocument.css';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */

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

const controls = [
    {
        name: 'Inside',
        id: 'inside',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Below',
        id: 'below',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Between',
        id: 'between',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Vertical',
        id: 'vertical',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Horizontal',
        id: 'horizontal',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Top',
        id: 'top',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Right',
        id: 'right',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Bottom',
        id: 'bottom',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Left',
        id: 'left',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Visual guides',
                id: 'hasGuides',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const SpacingExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        inside: 'base',
        below: 'small',
        between: 'small',
        hasGuides: true,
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

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        isFullWidth={true}
                        componentSlot={
                            <div style={{display: 'flex', flexDirection: 'column'}}>
                                <div className={!exampleState.hasGuides ? 'cmds-docs-spacing-bg-none' : ''}>
                                    <Spacing below={exampleState.below}>
                                        <div className="cmds-docs-spacing-bg-outer">
                                            <Spacing
                                                below="none"
                                                {...{
                                                    inside: exampleState.inside,
                                                    vertical: exampleState.vertical,
                                                    horizontal: exampleState.horizontal,
                                                    top: exampleState.top,
                                                    right: exampleState.right,
                                                    bottom: exampleState.bottom,
                                                    left: exampleState.left,
                                                }}>
                                                <div className="cmds-docs-spacing-bg-between">
                                                    <Spacing between={exampleState.between}>
                                                        <h2 className="cmds-font-size--x-large">Spacing component</h2>
                                                        <div>
                                                            Spacing is used to wrap content and apply spacing inside or
                                                            outside of that content. It can also be used to apply
                                                            outside spacing to its children. All size properties come
                                                            with the same set of values.
                                                        </div>
                                                        <div>
                                                            Multiple Spacing properties can be used on a single{' '}
                                                            <code>&lt;Spacing&gt;</code> component. The component can
                                                            also be nested as many times as required.
                                                        </div>
                                                        <div>
                                                            In this component preview, if you have visual guides on, the
                                                            boundaries of the Spacing component are indicated with
                                                            borders and lightly coloured areas.
                                                        </div>
                                                    </Spacing>
                                                </div>
                                            </Spacing>
                                        </div>
                                    </Spacing>
                                    <Spacing below={exampleState.below}>
                                        <div className="cmds-docs-spacing-bg-outer">
                                            <Spacing
                                                below="none"
                                                {...{
                                                    inside: exampleState.inside,
                                                    vertical: exampleState.vertical,
                                                    horizontal: exampleState.horizontal,
                                                    top: exampleState.top,
                                                    right: exampleState.right,
                                                    bottom: exampleState.bottom,
                                                    left: exampleState.left,
                                                }}>
                                                <div className="cmds-docs-spacing-bg-between">
                                                    <Spacing between={exampleState.between}>
                                                        <h2 className="cmds-heading-title">Enter your details</h2>
                                                        <div>
                                                            Use the form below to enter your details into the
                                                            competition.
                                                        </div>
                                                        <Select
                                                            id="example-select-title"
                                                            label="Name"
                                                            placeholderText="Title"
                                                            connectRight={
                                                                <div style={{marginLeft: '0.5rem', width: '70%'}}>
                                                                    <Input
                                                                        id="example-name"
                                                                        label="First and last name"
                                                                        hideLabel={true}
                                                                        placeholder="John A. Zoidberg"
                                                                    />
                                                                </div>
                                                            }>
                                                            <option>Mr.</option>
                                                            <option>Mrs.</option>
                                                            <option>Miss</option>
                                                            <option>Ms.</option>
                                                            <option>Mx.</option>
                                                            <option>M.</option>
                                                            <option>Master</option>
                                                            <option selected={true}>Dr.</option>
                                                            <option>Sir</option>
                                                            <option>Lady</option>
                                                            <option>Dame</option>
                                                            <option>Lord</option>
                                                            <option>Fr.</option>
                                                            <option>Sr.</option>
                                                            <option>Rabbi</option>
                                                            <option>No title</option>
                                                        </Select>
                                                        <Select id="example-select" label="Location">
                                                            <option>Sydney</option>
                                                            <option>Nashville</option>
                                                            <option>New York</option>
                                                            <option>Wellington</option>
                                                            <option>San Francisco</option>
                                                            <option>London</option>
                                                            <option>Uruguay</option>
                                                            <option>Other</option>
                                                        </Select>
                                                        <div>
                                                            <Button appearance="flat-primary" id="example-submit">Submit form</Button>
                                                        </div>
                                                    </Spacing>
                                                </div>
                                            </Spacing>
                                        </div>
                                    </Spacing>
                                </div>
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
                hiddenProps={['hasGuides', 'between']}
                name="Spacing"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';

const Example = () => {
    return (
        <Spacing${
            exampleState.inside
                ? `
            inside="${exampleState.inside}"`
                : ''
        }${
                    exampleState.below
                        ? `
            below="${exampleState.below}"`
                        : ''
                }${
                    exampleState.left
                        ? `
            left="${exampleState.left}"`
                        : ''
                }${
                    exampleState.vertical
                        ? `
            vertical="${exampleState.vertical}"`
                        : ''
                }${
                    exampleState.horizontal
                        ? `
            horizontal="${exampleState.horizontal}"`
                        : ''
                }${
                    exampleState.right
                        ? `
            right="${exampleState.right}"`
                        : ''
                }${
                    exampleState.top
                        ? `
            top="${exampleState.top}"`
                        : ''
                }${
                    exampleState.bottom
                        ? `
            bottom="${exampleState.bottom}"`
                        : ''
                }>
            <Spacing between="${exampleState.between ? exampleState.between : ''}">
                <h2 className="cmds-font-size--x-large">Spacing component</h2>
                <div>
                    Spacing is used to wrap content and apply spacing inside or outside of that
                    content. It can also be used to apply outside spacing to its children. All size
                    properties come with the same set of values.
                </div>
                <div>
                    Multiple Spacing properties can be used on a single <code>&lt;Spacing&gt;</code>
                    component. The component can also be nested as many times as required.
                </div>
                <div>
                    In this component preview, if you have visual guides on, the boundaries of the
                    Spacing component are indicated with borders and lightly coloured areas.
                </div>
            </Spacing>
        </Spacing>
    );
}

export {Example};`}
            />
        </div>
    );
};

export {SpacingExamples};
