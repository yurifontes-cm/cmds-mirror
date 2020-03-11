import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import {Select} from '@cmds/select';
import {Input} from '@cmds/input';
import {Tabs, Tab} from '@cmds/tabs';
import {Codeblock} from '@cmds/codeblock';
import {generateCodeSample} from './exampleHelpers';

interface ComponentProps {
    [key: string]: any;
}

const SpacingExamplePreview = ({componentProps}: ComponentProps) => {
    const {hasGuides, vertical, horizontal, inside, below, between, top, right, bottom, left} = componentProps;

    return (
        <React.Fragment>
            <div className={!hasGuides && 'doc-c-bg doc-c-bg--none'}>
                <Spacing below={below}>
                    <div className="doc-c-bg-grey-box">
                        <Spacing {...componentProps} below="none">
                            <div className="doc-c-bg-medium">
                                <Banner appearance="info" heading="You are viewing the Spacing component preview" />
                            </div>
                        </Spacing>
                    </div>
                </Spacing>
                <Spacing below={below}>
                    <div className="doc-c-bg-grey-box">
                        <Spacing {...componentProps} below="none">
                            <div className="doc-c-bg-medium">
                                <Spacing between={between}>
                                    <h2 className="cmds-font-size--x-large">Spacing introduction</h2>
                                    <div>
                                        Spacing is used to wrap content and apply spacing inside or outside of that
                                        content. It can also be used to apply outside spacing to its children. All size
                                        properties come with the same set of values.
                                    </div>
                                    <div>
                                        Multiple Spacing properties can be used on a single <code>&lt;Spacing&gt;</code>{' '}
                                        component. The component can also be nested as many times as required.
                                    </div>
                                    <div>
                                        In this component preview, if you have visual guides on, the boundaries of the
                                        Spacing component are indicated with borders and lightly coloured areas.
                                    </div>
                                </Spacing>
                            </div>
                        </Spacing>
                    </div>
                </Spacing>
                <Spacing below={below}>
                    <div className="doc-c-bg-grey-box">
                        <Spacing {...componentProps} below="none">
                            <div className="doc-c-bg-medium">
                                <Spacing between={between}>
                                    <h2 className="cmds-heading-title">Enter your details</h2>
                                    <div>Use the form below to enter your details into the competition.</div>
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
        </React.Fragment>
    );
};

const SpacingExamples = () => {

    const [stateProps, onSetStateProps] = useState({});

    const codeSampleConfig = {
        componentName: `Spacing`,
        // boolean based for now
        children: {
            default: `
    <div className="doc-c-bg-medium">
        <Banner appearance="info"
            heading="You are viewing the Spacing component preview"
        />
    </div>
`,
        },
        implicitProperties: {
            horizontal: '',
            vertical: '',
            top: '',
            right: '',
            bottom: '',
            left: '',
        },
        conditionalProperties: {},
        properties: {
            below: {
                type: 'string',
                disabledBy: {},
            },
            inside: {
                type: 'string',
                disabledBy: {},
            },
            between: {
                type: 'string',
                disabledBy: {},
            },
            horizontal: {
                type: 'string',
                disabledBy: {},
            },
            vertical: {
                type: 'string',
                disabledBy: {},
            },
            top: {
                type: 'string',
                disabledBy: {},
            },
            right: {
                type: 'string',
                disabledBy: {},
            },
            bottom: {
                type: 'string',
                disabledBy: {},
            },
            left: {
                type: 'string',
                disabledBy: {},
            },
        },
    };

    const codeSample = generateCodeSample(codeSampleConfig, stateProps);

    return (
        <Spacing between="base">
            <InteractiveExample
                onPropChange={(change) => onSetStateProps(change)}
                id="spacing"
                defaultProps={{
                    hasGuides: true,
                    vertical: '',
                    horizontal: '',
                    inside: 'base',
                    below: 'small',
                    between: 'small',
                    top: '',
                    right: '',
                    bottom: '',
                    left: '',
                }}
                controlsData={[
                    {
                        type: 'toggle',
                        propName: 'hasGuides',
                        value: true,
                        displayName: 'Visual guides',
                    },
                ]}
                attributesData={{
                    Inside: [
                        {
                            type: 'select',
                            propName: 'inside',
                            value: 'none',
                            displayName: 'None',
                        },
                        {
                            type: 'select',
                            propName: 'inside',
                            value: 'tiny',
                            displayName: 'Tiny',
                        },
                        {
                            type: 'select',
                            propName: 'inside',
                            value: 'small',
                            displayName: 'Small',
                        },
                        {
                            type: 'select',
                            propName: 'inside',
                            value: 'base',
                            displayName: 'Base',
                        },
                        {
                            type: 'select',
                            propName: 'inside',
                            value: 'medium',
                            displayName: 'Medium',
                        },
                        {
                            type: 'select',
                            propName: 'inside',
                            value: 'large',
                            displayName: 'Large',
                        },
                        {
                            type: 'select',
                            propName: 'inside',
                            value: 'x-large',
                            displayName: 'X-Large',
                        },
                        {
                            type: 'select',
                            propName: 'inside',
                            value: 'xx-large',
                            displayName: 'XX-Large',
                        },
                    ],
                    Below: [
                        {
                            type: 'select',
                            propName: 'below',
                            value: 'none',
                            displayName: 'None',
                        },
                        {
                            type: 'select',
                            propName: 'below',
                            value: 'tiny',
                            displayName: 'Tiny',
                        },
                        {
                            type: 'select',
                            propName: 'below',
                            value: 'small',
                            displayName: 'Small',
                        },
                        {
                            type: 'select',
                            propName: 'below',
                            value: 'base',
                            displayName: 'Base',
                        },
                        {
                            type: 'select',
                            propName: 'below',
                            value: 'medium',
                            displayName: 'Medium',
                        },
                        {
                            type: 'select',
                            propName: 'below',
                            value: 'large',
                            displayName: 'Large',
                        },
                        {
                            type: 'select',
                            propName: 'below',
                            value: 'x-large',
                            displayName: 'X-Large',
                        },
                        {
                            type: 'select',
                            propName: 'below',
                            value: 'xx-large',
                            displayName: 'XX-Large',
                        },
                    ],
                    Between: [
                        {
                            type: 'select',
                            propName: 'between',
                            value: 'none',
                            displayName: 'None',
                        },
                        {
                            type: 'select',
                            propName: 'between',
                            value: 'tiny',
                            displayName: 'Tiny',
                        },
                        {
                            type: 'select',
                            propName: 'between',
                            value: 'small',
                            displayName: 'Small',
                        },
                        {
                            type: 'select',
                            propName: 'between',
                            value: 'base',
                            displayName: 'Base',
                        },
                        {
                            type: 'select',
                            propName: 'between',
                            value: 'medium',
                            displayName: 'Medium',
                        },
                        {
                            type: 'select',
                            propName: 'between',
                            value: 'large',
                            displayName: 'Large',
                        },
                        {
                            type: 'select',
                            propName: 'between',
                            value: 'x-large',
                            displayName: 'X-Large',
                        },
                        {
                            type: 'select',
                            propName: 'between',
                            value: 'xx-large',
                            displayName: 'XX-Large',
                        },
                    ],
                    Explicit: [
                        {
                            Vertical: [
                                {
                                    type: 'select',
                                    propName: 'vertical',
                                    value: '',
                                    displayName: 'Default (unspecified)',
                                },
                                {
                                    type: 'select',
                                    propName: 'vertical',
                                    value: 'none',
                                    displayName: 'None',
                                },
                                {
                                    type: 'select',
                                    propName: 'vertical',
                                    value: 'tiny',
                                    displayName: 'Tiny',
                                },
                                {
                                    type: 'select',
                                    propName: 'vertical',
                                    value: 'small',
                                    displayName: 'Small',
                                },
                                {
                                    type: 'select',
                                    propName: 'vertical',
                                    value: 'base',
                                    displayName: 'Base',
                                },
                                {
                                    type: 'select',
                                    propName: 'vertical',
                                    value: 'medium',
                                    displayName: 'Medium',
                                },
                                {
                                    type: 'select',
                                    propName: 'vertical',
                                    value: 'large',
                                    displayName: 'Large',
                                },
                                {
                                    type: 'select',
                                    propName: 'vertical',
                                    value: 'x-large',
                                    displayName: 'X-Large',
                                },
                                {
                                    type: 'select',
                                    propName: 'vertical',
                                    value: 'xx-large',
                                    displayName: 'XX-Large',
                                },
                            ],
                            Horizontal: [
                                {
                                    type: 'select',
                                    propName: 'horizontal',
                                    value: '',
                                    displayName: 'Default (unspecified)',
                                },
                                {
                                    type: 'select',
                                    propName: 'horizontal',
                                    value: 'none',
                                    displayName: 'None',
                                },
                                {
                                    type: 'select',
                                    propName: 'horizontal',
                                    value: 'tiny',
                                    displayName: 'Tiny',
                                },
                                {
                                    type: 'select',
                                    propName: 'horizontal',
                                    value: 'small',
                                    displayName: 'Small',
                                },
                                {
                                    type: 'select',
                                    propName: 'horizontal',
                                    value: 'base',
                                    displayName: 'Base',
                                },
                                {
                                    type: 'select',
                                    propName: 'horizontal',
                                    value: 'medium',
                                    displayName: 'Medium',
                                },
                                {
                                    type: 'select',
                                    propName: 'horizontal',
                                    value: 'large',
                                    displayName: 'Large',
                                },
                                {
                                    type: 'select',
                                    propName: 'horizontal',
                                    value: 'x-large',
                                    displayName: 'X-Large',
                                },
                                {
                                    type: 'select',
                                    propName: 'horizontal',
                                    value: 'xx-large',
                                    displayName: 'XX-Large',
                                },
                            ],
                            Top: [
                                {
                                    type: 'select',
                                    propName: 'top',
                                    value: '',
                                    displayName: 'Default (unspecified)',
                                },
                                {
                                    type: 'select',
                                    propName: 'top',
                                    value: 'none',
                                    displayName: 'None',
                                },
                                {
                                    type: 'select',
                                    propName: 'top',
                                    value: 'tiny',
                                    displayName: 'Tiny',
                                },
                                {
                                    type: 'select',
                                    propName: 'top',
                                    value: 'small',
                                    displayName: 'Small',
                                },
                                {
                                    type: 'select',
                                    propName: 'top',
                                    value: 'base',
                                    displayName: 'Base',
                                },
                                {
                                    type: 'select',
                                    propName: 'top',
                                    value: 'medium',
                                    displayName: 'Medium',
                                },
                                {
                                    type: 'select',
                                    propName: 'top',
                                    value: 'large',
                                    displayName: 'Large',
                                },
                                {
                                    type: 'select',
                                    propName: 'top',
                                    value: 'x-large',
                                    displayName: 'X-Large',
                                },
                                {
                                    type: 'select',
                                    propName: 'top',
                                    value: 'xx-large',
                                    displayName: 'XX-Large',
                                },
                            ],
                            Right: [
                                {
                                    type: 'select',
                                    propName: 'right',
                                    value: '',
                                    displayName: 'Default (unspecified)',
                                },
                                {
                                    type: 'select',
                                    propName: 'right',
                                    value: 'none',
                                    displayName: 'None',
                                },
                                {
                                    type: 'select',
                                    propName: 'right',
                                    value: 'tiny',
                                    displayName: 'Tiny',
                                },
                                {
                                    type: 'select',
                                    propName: 'right',
                                    value: 'small',
                                    displayName: 'Small',
                                },
                                {
                                    type: 'select',
                                    propName: 'right',
                                    value: 'base',
                                    displayName: 'Base',
                                },
                                {
                                    type: 'select',
                                    propName: 'right',
                                    value: 'medium',
                                    displayName: 'Medium',
                                },
                                {
                                    type: 'select',
                                    propName: 'right',
                                    value: 'large',
                                    displayName: 'Large',
                                },
                                {
                                    type: 'select',
                                    propName: 'right',
                                    value: 'x-large',
                                    displayName: 'X-Large',
                                },
                                {
                                    type: 'select',
                                    propName: 'right',
                                    value: 'xx-large',
                                    displayName: 'XX-Large',
                                },
                            ],
                            Bottom: [
                                {
                                    type: 'select',
                                    propName: 'bottom',
                                    value: '',
                                    displayName: 'Default (unspecified)',
                                },
                                {
                                    type: 'select',
                                    propName: 'bottom',
                                    value: 'none',
                                    displayName: 'None',
                                },
                                {
                                    type: 'select',
                                    propName: 'bottom',
                                    value: 'tiny',
                                    displayName: 'Tiny',
                                },
                                {
                                    type: 'select',
                                    propName: 'bottom',
                                    value: 'small',
                                    displayName: 'Small',
                                },
                                {
                                    type: 'select',
                                    propName: 'bottom',
                                    value: 'base',
                                    displayName: 'Base',
                                },
                                {
                                    type: 'select',
                                    propName: 'bottom',
                                    value: 'medium',
                                    displayName: 'Medium',
                                },
                                {
                                    type: 'select',
                                    propName: 'bottom',
                                    value: 'large',
                                    displayName: 'Large',
                                },
                                {
                                    type: 'select',
                                    propName: 'bottom',
                                    value: 'x-large',
                                    displayName: 'X-Large',
                                },
                                {
                                    type: 'select',
                                    propName: 'bottom',
                                    value: 'xx-large',
                                    displayName: 'XX-Large',
                                },
                            ],
                            Left: [
                                {
                                    type: 'select',
                                    propName: 'left',
                                    value: '',
                                    displayName: 'Default (unspecified)',
                                },
                                {
                                    type: 'select',
                                    propName: 'left',
                                    value: 'none',
                                    displayName: 'None',
                                },
                                {
                                    type: 'select',
                                    propName: 'left',
                                    value: 'tiny',
                                    displayName: 'Tiny',
                                },
                                {
                                    type: 'select',
                                    propName: 'left',
                                    value: 'small',
                                    displayName: 'Small',
                                },
                                {
                                    type: 'select',
                                    propName: 'left',
                                    value: 'base',
                                    displayName: 'Base',
                                },
                                {
                                    type: 'select',
                                    propName: 'left',
                                    value: 'medium',
                                    displayName: 'Medium',
                                },
                                {
                                    type: 'select',
                                    propName: 'left',
                                    value: 'large',
                                    displayName: 'Large',
                                },
                                {
                                    type: 'select',
                                    propName: 'left',
                                    value: 'x-large',
                                    displayName: 'X-Large',
                                },
                                {
                                    type: 'select',
                                    propName: 'left',
                                    value: 'xx-large',
                                    displayName: 'XX-Large',
                                },
                            ],
                        },
                    ],
                }}
                component={(componentProps) => <SpacingExamplePreview {...componentProps} />}
                code={codeSample}
            />
        </Spacing>
    );
};

export {SpacingExamples};

/**
 * <Spacing below={size}>
    <Spacing inside={size}>
        <div className="doc-c-bg-medium">
            <Banner appearance="info"
                heading="You are viewing the Spacing component preview"
            />
        </div>
    </Spacing>
</Spacing>
<Spacing below={size}>
    <Spacing between={between}>
        <h2 className="cmds-font-size--x-large">Spacing introduction</h2>
        <div>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. All size properties come with the same set of values.</div>
        <div>Multiple Spacing properties can be used on a single <code>&lt;Spacing&gt;</code> component. The component can also be nested as many times as required.</div>
        <div>In this component preview, if you have visual guides on, the boundaries of the Spacing component are indicated with borders and lightly coloured areas.</div>
        <Spacing top={size}>
            <Button id="example-submit">Submit form</Button>
        </Spacing>
    </Spacing>
</Spacing>
 */