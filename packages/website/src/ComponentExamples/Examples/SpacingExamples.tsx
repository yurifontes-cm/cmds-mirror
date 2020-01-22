import React from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import {Select} from '@cmds/select';
import {Input} from '@cmds/input';
import {Tabs, Tab} from '@cmds/tabs';
import {Codeblock} from '@cmds/codeblock';

interface ComponentProps {
    [key: string]: any;
}

const SpacingExamplePreview = ({componentProps}: ComponentProps) => {
    const {
        hasGuides,
        insideVerticalSize,
        insideHorizontalSize,
        insideSize,
        outsideSize,
        childrenSize,
        topSize,
        rightSize,
        bottomSize,
        leftSize,
    } = componentProps;

    return (
        <React.Fragment>
            <div className={!hasGuides && 'doc-c-bg doc-c-bg--none'}>
                <Spacing outsideSize={outsideSize}>
                    <div className="doc-c-bg-grey-box">
                        <Spacing {...componentProps} outsideSize="none">
                            <div className="doc-c-bg-medium">
                                <Banner appearance="info"
                                    heading="You are viewing the Spacing component preview"
                                />
                            </div>
                        </Spacing>
                    </div>
                </Spacing>
                <Spacing outsideSize={outsideSize}>
                    <div className="doc-c-bg-grey-box">
                        <Spacing {...componentProps} outsideSize="none">
                            <div className="doc-c-bg-medium">
                                <Spacing childrenSize={childrenSize}>
                                    <h2 className="cmds-font-size--x-large">Spacing introduction</h2>
                                    <div>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. All size properties come with the same set of values.</div>
                                    <div>Multiple Spacing properties can be used on a single <code>&lt;Spacing&gt;</code> component. The component can also be nested as many times as required.</div>
                                    <div>In this component preview, if you have visual guides on, the boundaries of the Spacing component are indicated with borders and lightly coloured areas.</div>
                                </Spacing>
                            </div>
                        </Spacing>
                    </div>
                </Spacing>
                <Spacing outsideSize={outsideSize}>
                    <div className="doc-c-bg-grey-box">
                        <Spacing {...componentProps} outsideSize="none">
                            <div className="doc-c-bg-medium">
                                <Spacing childrenSize={childrenSize}>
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
                                        }
                                    >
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
                                    <div><Button id="example-submit">Submit form</Button></div>
                                </Spacing>
                            </div>
                        </Spacing>
                    </div>
                </Spacing>
            </div>
        </React.Fragment>
    );
}

const SpacingExamples = () => (
    <Spacing childrenSize="base">
        <InteractiveExample
            id="spacing"
            defaultProps={
                {
                    hasGuides: true,
                    insideVerticalSize: '',
                    insideHorizontalSize: '',
                    insideSize: 'base',
                    outsideSize: 'small',
                    childrenSize: 'small',
                    topSize: '',
                    rightSize: '',
                    bottomSize: '',
                    leftSize: '',
                }
            }
            controlsData={
                [
                    {
                        type: 'toggle',
                        propName: 'hasGuides',
                        value: true,
                        displayName: 'Visual guides',
                    }
                ]
            }
            attributesData={
                {
                    'Inside': [
                        {
                            type: 'select',
                            propName: 'insideSize',
                            value: 'none',
                            displayName: 'None',
                        },
                        {
                            type: 'select',
                            propName: 'insideSize',
                            value: 'tiny',
                            displayName: 'Tiny',
                        },
                        {
                            type: 'select',
                            propName: 'insideSize',
                            value: 'small',
                            displayName: 'Small',
                        },
                        {
                            type: 'select',
                            propName: 'insideSize',
                            value: 'base',
                            displayName: 'Base',
                        },
                        {
                            type: 'select',
                            propName: 'insideSize',
                            value: 'medium',
                            displayName: 'Medium',
                        },
                        {
                            type: 'select',
                            propName: 'insideSize',
                            value: 'large',
                            displayName: 'Large',
                        },
                        {
                            type: 'select',
                            propName: 'insideSize',
                            value: 'x-large',
                            displayName: 'X-Large',
                        },
                        {
                            type: 'select',
                            propName: 'insideSize',
                            value: 'xx-large',
                            displayName: 'XX-Large',
                        },
                    ],
                    'Outside': [
                        {
                            type: 'select',
                            propName: 'outsideSize',
                            value: 'none',
                            displayName: 'None',
                        },
                        {
                            type: 'select',
                            propName: 'outsideSize',
                            value: 'tiny',
                            displayName: 'Tiny',
                        },
                        {
                            type: 'select',
                            propName: 'outsideSize',
                            value: 'small',
                            displayName: 'Small',
                        },
                        {
                            type: 'select',
                            propName: 'outsideSize',
                            value: 'base',
                            displayName: 'Base',
                        },
                        {
                            type: 'select',
                            propName: 'outsideSize',
                            value: 'medium',
                            displayName: 'Medium',
                        },
                        {
                            type: 'select',
                            propName: 'outsideSize',
                            value: 'large',
                            displayName: 'Large',
                        },
                        {
                            type: 'select',
                            propName: 'outsideSize',
                            value: 'x-large',
                            displayName: 'X-Large',
                        },
                        {
                            type: 'select',
                            propName: 'outsideSize',
                            value: 'xx-large',
                            displayName: 'XX-Large',
                        },
                    ],
                    'Children': [
                        {
                            type: 'select',
                            propName: 'childrenSize',
                            value: 'none',
                            displayName: 'None',
                        },
                        {
                            type: 'select',
                            propName: 'childrenSize',
                            value: 'tiny',
                            displayName: 'Tiny',
                        },
                        {
                            type: 'select',
                            propName: 'childrenSize',
                            value: 'small',
                            displayName: 'Small',
                        },
                        {
                            type: 'select',
                            propName: 'childrenSize',
                            value: 'base',
                            displayName: 'Base',
                        },
                        {
                            type: 'select',
                            propName: 'childrenSize',
                            value: 'medium',
                            displayName: 'Medium',
                        },
                        {
                            type: 'select',
                            propName: 'childrenSize',
                            value: 'large',
                            displayName: 'Large',
                        },
                        {
                            type: 'select',
                            propName: 'childrenSize',
                            value: 'x-large',
                            displayName: 'X-Large',
                        },
                        {
                            type: 'select',
                            propName: 'childrenSize',
                            value: 'xx-large',
                            displayName: 'XX-Large',
                        },
                    ],
                    'Explicit': [{
                        'Inside vertical': [
                            {
                                type: 'select',
                                propName: 'insideVerticalSize',
                                value: '',
                                displayName: 'Default (unspecified)',
                            },
                            {
                                type: 'select',
                                propName: 'insideVerticalSize',
                                value: 'none',
                                displayName: 'None',
                            },
                            {
                                type: 'select',
                                propName: 'insideVerticalSize',
                                value: 'tiny',
                                displayName: 'Tiny',
                            },
                            {
                                type: 'select',
                                propName: 'insideVerticalSize',
                                value: 'small',
                                displayName: 'Small',
                            },
                            {
                                type: 'select',
                                propName: 'insideVerticalSize',
                                value: 'base',
                                displayName: 'Base',
                            },
                            {
                                type: 'select',
                                propName: 'insideVerticalSize',
                                value: 'medium',
                                displayName: 'Medium',
                            },
                            {
                                type: 'select',
                                propName: 'insideVerticalSize',
                                value: 'large',
                                displayName: 'Large',
                            },
                            {
                                type: 'select',
                                propName: 'insideVerticalSize',
                                value: 'x-large',
                                displayName: 'X-Large',
                            },
                            {
                                type: 'select',
                                propName: 'insideVerticalSize',
                                value: 'xx-large',
                                displayName: 'XX-Large',
                            },
                        ],
                        'Inside horizontal': [
                            {
                                type: 'select',
                                propName: 'insideHorizontalSize',
                                value: '',
                                displayName: 'Default (unspecified)',
                            },
                            {
                                type: 'select',
                                propName: 'insideHorizontalSize',
                                value: 'none',
                                displayName: 'None',
                            },
                            {
                                type: 'select',
                                propName: 'insideHorizontalSize',
                                value: 'tiny',
                                displayName: 'Tiny',
                            },
                            {
                                type: 'select',
                                propName: 'insideHorizontalSize',
                                value: 'small',
                                displayName: 'Small',
                            },
                            {
                                type: 'select',
                                propName: 'insideHorizontalSize',
                                value: 'base',
                                displayName: 'Base',
                            },
                            {
                                type: 'select',
                                propName: 'insideHorizontalSize',
                                value: 'medium',
                                displayName: 'Medium',
                            },
                            {
                                type: 'select',
                                propName: 'insideHorizontalSize',
                                value: 'large',
                                displayName: 'Large',
                            },
                            {
                                type: 'select',
                                propName: 'insideHorizontalSize',
                                value: 'x-large',
                                displayName: 'X-Large',
                            },
                            {
                                type: 'select',
                                propName: 'insideHorizontalSize',
                                value: 'xx-large',
                                displayName: 'XX-Large',
                            },
                        ],
                        'Top': [
                            {
                                type: 'select',
                                propName: 'topSize',
                                value: '',
                                displayName: 'Default (unspecified)',
                            },
                            {
                                type: 'select',
                                propName: 'topSize',
                                value: 'none',
                                displayName: 'None',
                            },
                            {
                                type: 'select',
                                propName: 'topSize',
                                value: 'tiny',
                                displayName: 'Tiny',
                            },
                            {
                                type: 'select',
                                propName: 'topSize',
                                value: 'small',
                                displayName: 'Small',
                            },
                            {
                                type: 'select',
                                propName: 'topSize',
                                value: 'base',
                                displayName: 'Base',
                            },
                            {
                                type: 'select',
                                propName: 'topSize',
                                value: 'medium',
                                displayName: 'Medium',
                            },
                            {
                                type: 'select',
                                propName: 'topSize',
                                value: 'large',
                                displayName: 'Large',
                            },
                            {
                                type: 'select',
                                propName: 'topSize',
                                value: 'x-large',
                                displayName: 'X-Large',
                            },
                            {
                                type: 'select',
                                propName: 'topSize',
                                value: 'xx-large',
                                displayName: 'XX-Large',
                            },
                        ],
                        'Right': [
                            {
                                type: 'select',
                                propName: 'rightSize',
                                value: '',
                                displayName: 'Default (unspecified)',
                            },
                            {
                                type: 'select',
                                propName: 'rightSize',
                                value: 'none',
                                displayName: 'None',
                            },
                            {
                                type: 'select',
                                propName: 'rightSize',
                                value: 'tiny',
                                displayName: 'Tiny',
                            },
                            {
                                type: 'select',
                                propName: 'rightSize',
                                value: 'small',
                                displayName: 'Small',
                            },
                            {
                                type: 'select',
                                propName: 'rightSize',
                                value: 'base',
                                displayName: 'Base',
                            },
                            {
                                type: 'select',
                                propName: 'rightSize',
                                value: 'medium',
                                displayName: 'Medium',
                            },
                            {
                                type: 'select',
                                propName: 'rightSize',
                                value: 'large',
                                displayName: 'Large',
                            },
                            {
                                type: 'select',
                                propName: 'rightSize',
                                value: 'x-large',
                                displayName: 'X-Large',
                            },
                            {
                                type: 'select',
                                propName: 'rightSize',
                                value: 'xx-large',
                                displayName: 'XX-Large',
                            },
                        ],
                        'Bottom': [
                            {
                                type: 'select',
                                propName: 'bottomSize',
                                value: '',
                                displayName: 'Default (unspecified)',
                            },
                            {
                                type: 'select',
                                propName: 'bottomSize',
                                value: 'none',
                                displayName: 'None',
                            },
                            {
                                type: 'select',
                                propName: 'bottomSize',
                                value: 'tiny',
                                displayName: 'Tiny',
                            },
                            {
                                type: 'select',
                                propName: 'bottomSize',
                                value: 'small',
                                displayName: 'Small',
                            },
                            {
                                type: 'select',
                                propName: 'bottomSize',
                                value: 'base',
                                displayName: 'Base',
                            },
                            {
                                type: 'select',
                                propName: 'bottomSize',
                                value: 'medium',
                                displayName: 'Medium',
                            },
                            {
                                type: 'select',
                                propName: 'bottomSize',
                                value: 'large',
                                displayName: 'Large',
                            },
                            {
                                type: 'select',
                                propName: 'bottomSize',
                                value: 'x-large',
                                displayName: 'X-Large',
                            },
                            {
                                type: 'select',
                                propName: 'bottomSize',
                                value: 'xx-large',
                                displayName: 'XX-Large',
                            },
                        ],
                        'Left': [
                            {
                                type: 'select',
                                propName: 'leftSize',
                                value: '',
                                displayName: 'Default (unspecified)',
                            },
                            {
                                type: 'select',
                                propName: 'leftSize',
                                value: 'none',
                                displayName: 'None',
                            },
                            {
                                type: 'select',
                                propName: 'leftSize',
                                value: 'tiny',
                                displayName: 'Tiny',
                            },
                            {
                                type: 'select',
                                propName: 'leftSize',
                                value: 'small',
                                displayName: 'Small',
                            },
                            {
                                type: 'select',
                                propName: 'leftSize',
                                value: 'base',
                                displayName: 'Base',
                            },
                            {
                                type: 'select',
                                propName: 'leftSize',
                                value: 'medium',
                                displayName: 'Medium',
                            },
                            {
                                type: 'select',
                                propName: 'leftSize',
                                value: 'large',
                                displayName: 'Large',
                            },
                            {
                                type: 'select',
                                propName: 'leftSize',
                                value: 'x-large',
                                displayName: 'X-Large',
                            },
                            {
                                type: 'select',
                                propName: 'leftSize',
                                value: 'xx-large',
                                displayName: 'XX-Large',
                            },
                        ],
                    }],
                }
            }
            component={(componentProps) => <SpacingExamplePreview {...componentProps} />}
            code={
`<Spacing outsideSize={size}>
    <Spacing insideSize={size}>
        <div className="doc-c-bg-medium">
            <Banner appearance="info"
                heading="You are viewing the Spacing component preview"
            />
        </div>
    </Spacing>
</Spacing>
<Spacing outsideSize={size}>
    <Spacing childrenSize={childrenSize}>
        <h2 className="cmds-font-size--x-large">Spacing introduction</h2>
        <div>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. All size properties come with the same set of values.</div>
        <div>Multiple Spacing properties can be used on a single <code>&lt;Spacing&gt;</code> component. The component can also be nested as many times as required.</div>
        <div>In this component preview, if you have visual guides on, the boundaries of the Spacing component are indicated with borders and lightly coloured areas.</div>
        <Spacing topSize={size}>
            <Button id="example-submit">Submit form</Button>
        </Spacing>
    </Spacing>
</Spacing>`
            }
        />
    </Spacing>
);

export {SpacingExamples};
