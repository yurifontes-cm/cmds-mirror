import React, {Component, useState} from 'react';
import {Spacing} from '../src';
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {Select} from '@cmds/select';
import {staticExamples} from './StaticExamples';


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

const controlSetup = {
    controls,
    defaultState: {
        inside: 'base',
        below: 'small',
        between: 'small',
        hasGuides: true,
    }
}

const BorderElement = ({children}) => <div style={{border: `1px solid forestgreen`, backgroundColor: 'peachpuff'}}>{children}</div>;


const InteractiveExample = ({controlState: exampleState}) => {
    return (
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
                                        <Button id="example-submit">Submit form</Button>
                                    </div>
                                </Spacing>
                            </div>
                        </Spacing>
                    </div>
                </Spacing>
            </div>
        </div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    ...staticExamples,
];

export {examples};
