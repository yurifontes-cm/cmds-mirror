import React, {Component, useState} from 'react';
import {Spacing} from '../src';
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {Select} from '@cmds/select';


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


const toggleNoneSpacing = () => {
    const [isActive, setActive] = useState(true);

    return (
        <BorderElement>
            <Spacing below={isActive ? 'large' : 'none'}>
                What is this large spacing?{' '}
                <button
                    onClick={() => {
                        setActive(!isActive);
                    }}>
                    Change spacing
                </button>
            </Spacing>
        </BorderElement>
    );
};

const singleOverrideSpacing = () => (
    <BorderElement>
        <Spacing vertical="large" top="tiny">Inside vertical large, tiny top</Spacing>
    </BorderElement>
);


const topTinySpacing = () => (
    <BorderElement>
        <Spacing top="tiny">Good morning!</Spacing>
    </BorderElement>
);

const topSmallSpacing = () => (
    <BorderElement>
        <Spacing top="small">Good morning!</Spacing>
    </BorderElement>
);

const topBaseSpacing = () => (
    <BorderElement>
        <Spacing top="base">Good morning!</Spacing>
    </BorderElement>
);

const topMediumSpacing = () => (
    <BorderElement>
        <Spacing top="medium">Good morning!</Spacing>
    </BorderElement>
);


const topLargeSpacing = () => (
    <BorderElement>
        <Spacing top="large">Good morning!</Spacing>
    </BorderElement>
);

const topXLargeSpacing = () => (
    <BorderElement>
        <Spacing top="x-large">Good morning!</Spacing>
    </BorderElement>
);


const topXXLargeSpacing = () => (
    <BorderElement>
        <Spacing top="xx-large">Good morning!</Spacing>
    </BorderElement>
);

// bottom


const bottomTinySpacing = () => (
    <BorderElement>
        <Spacing bottom="tiny">Good morning!</Spacing>
    </BorderElement>
);

const bottomSmallSpacing = () => (
    <BorderElement>
        <Spacing bottom="small">Good morning!</Spacing>
    </BorderElement>
);

const bottomBaseSpacing = () => (
    <BorderElement>
        <Spacing bottom="base">Good morning!</Spacing>
    </BorderElement>
);

const bottomMediumSpacing = () => (
    <BorderElement>
        <Spacing bottom="medium">Good morning!</Spacing>
    </BorderElement>
);


const bottomLargeSpacing = () => (
    <BorderElement>
        <Spacing bottom="large">Good morning!</Spacing>
    </BorderElement>
);

const bottomXLargeSpacing = () => (
    <BorderElement>
        <Spacing bottom="x-large">Good morning!</Spacing>
    </BorderElement>
);


const bottomXXLargeSpacing = () => (
    <BorderElement>
        <Spacing bottom="xx-large">Good morning!</Spacing>
    </BorderElement>
);
// left

const leftTinySpacing = () => (
    <BorderElement>
        <Spacing left="tiny">Good morning!</Spacing>
    </BorderElement>
);

const leftSmallSpacing = () => (
    <BorderElement>
        <Spacing left="small">Good morning!</Spacing>
    </BorderElement>
);

const leftBaseSpacing = () => (
    <BorderElement>
        <Spacing left="base">Good morning!</Spacing>
    </BorderElement>
);

const leftMediumSpacing = () => (
    <BorderElement>
        <Spacing left="medium">Good morning!</Spacing>
    </BorderElement>
);


const leftLargeSpacing = () => (
    <BorderElement>
        <Spacing left="large">Good morning!</Spacing>
    </BorderElement>
);

const leftXLargeSpacing = () => (
    <BorderElement>
        <Spacing left="x-large">Good morning!</Spacing>
    </BorderElement>
);


const leftXXLargeSpacing = () => (
    <BorderElement>
        <Spacing left="xx-large">Good morning!</Spacing>
    </BorderElement>
);

// right

const rightTinySpacing = () => (
    <BorderElement>
        <Spacing right="tiny">Good morning!</Spacing>
    </BorderElement>
);

const rightSmallSpacing = () => (
    <BorderElement>
        <Spacing right="small">Good morning!</Spacing>
    </BorderElement>
);

const rightBaseSpacing = () => (
    <BorderElement>
        <Spacing right="base">Good morning!</Spacing>
    </BorderElement>
);

const rightMediumSpacing = () => (
    <BorderElement>
        <Spacing right="medium">Good morning!</Spacing>
    </BorderElement>
);


const rightLargeSpacing = () => (
    <BorderElement>
        <Spacing right="large">Good morning!</Spacing>
    </BorderElement>
);

const rightXLargeSpacing = () => (
    <BorderElement>
        <Spacing right="x-large">Good morning!</Spacing>
    </BorderElement>
);


const rightXXLargeSpacing = () => (
    <BorderElement>
        <Spacing right="xx-large">Good morning!</Spacing>
    </BorderElement>
);



const defaultSpacing = () => (
    <BorderElement>
        <Spacing>Good morning!</Spacing>
    </BorderElement>
);

const insideSpacingTiny = () => (
    <BorderElement>
        <Spacing inside="tiny">
            inside tiny spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingSmall = () => (
    <BorderElement>
        <Spacing inside="small">
            inside small spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingBase = () => (
    <BorderElement>
        <Spacing inside="base">
            inside base spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingMedium = () => (
    <BorderElement>
        <Spacing inside="medium">
            inside medium spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingLarge = () => (
    <BorderElement>
        <Spacing inside="large">
            inside large spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingXLarge = () => (
    <BorderElement>
        <Spacing inside="x-large">
            inside x-large spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingXXLarge = () => (
    <BorderElement>
        <Spacing inside="xx-large">
            inside xx-large spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingNone = () => (
    <BorderElement>
        <Spacing inside="none">
            inside none spacing
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingTiny = () => (
    <BorderElement>
        <Spacing horizontal="tiny">
            <strong>inside horizontal tiny spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingSmall = () => (
    <BorderElement>
        <Spacing horizontal="small">
            <strong>inside horizontal small spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingBase = () => (
    <BorderElement>
        <Spacing horizontal="base">
            <strong>inside horizontal base spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingMedium = () => (
    <BorderElement>
        <Spacing horizontal="medium">
            <strong>inside horizontal medium spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingLarge = () => (
    <BorderElement>
        <Spacing horizontal="large">
            <strong>inside horizontal large spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingXLarge = () => (
    <BorderElement>
        <Spacing horizontal="x-large">
            <strong>inside horizontal x-large</strong> spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingXXLarge = () => (
    <BorderElement>
        <Spacing horizontal="xx-large">
            <strong>inside horizontal xx-large</strong> spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingNone = () => (
    <BorderElement>
        <Spacing horizontal="none">
            <strong>inside horizontal none spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingTiny = () => (
    <BorderElement>
        <Spacing vertical="tiny">
            <strong>inside vertical tiny spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingSmall = () => (
    <BorderElement>
        <Spacing vertical="small">
            <strong>inside vertical small spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingBase = () => (
    <BorderElement>
        <Spacing vertical="base">
            <strong>inside vertical base spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingMedium = () => (
    <BorderElement>
        <Spacing vertical="medium">
            <strong>inside vertical large spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingLarge = () => (
    <BorderElement>
        <Spacing vertical="large">
            <strong>inside vertical large spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingXLarge = () => (
    <BorderElement>
        <Spacing vertical="x-large">
            <strong>inside vertical x-large spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingXXLarge = () => (
    <BorderElement>
        <Spacing vertical="xx-large">
            <strong>inside vertical xx-large spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingNone = () => (
    <BorderElement>
        <Spacing vertical="none">
            <strong>inside vertical none spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideSpacingLargeSmall = () => (
    <BorderElement>
        <Spacing vertical="large" horizontal="small">
            <strong>inside large (vertical) and small (horizontal)</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideSpacingBaseMedium = () => (
    <BorderElement>
        <Spacing vertical="base" horizontal="medium">
            <strong>inside base (vertical) and medium (horizontal)</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const outsideSpacingTiny = () => (
    <div>
        <Spacing below="tiny">
            <BorderElement>outside tiny spacing</BorderElement>
        </Spacing>
        <Spacing below="tiny">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingSmall = () => (
    <div>
        <Spacing below="small">
            <BorderElement>outside small spacing</BorderElement>
        </Spacing>
        <Spacing below="small">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingBase = () => (
    <div>
        <Spacing below="base">
            <BorderElement>outside base spacing</BorderElement>
        </Spacing>
        <Spacing below="base">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingMedium = () => (
    <div>
        <Spacing below="medium">
            <BorderElement>outside medium spacing</BorderElement>
        </Spacing>
        <Spacing below="medium">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingLarge = () => (
    <div>
        <Spacing below="large">
            <BorderElement>outside large spacing</BorderElement>
        </Spacing>
        <Spacing below="large">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingXLarge = () => (
    <div>
        <Spacing below="x-large">
            <BorderElement>outside x-large spacing</BorderElement>
        </Spacing>
        <Spacing below="x-large">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingXXLarge = () => (
    <div>
        <Spacing below="xx-large">
            <BorderElement>outside xx-large spacing</BorderElement>
        </Spacing>
        <Spacing below="xx-large">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingNone = () => (
    <div>
        <Spacing below="none">
            <BorderElement>outside none spacing</BorderElement>
        </Spacing>
        <Spacing below="none">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const childrenSpacingTiny = () => (
    <Spacing between="tiny">
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
    </Spacing>
);

const childrenSpacingSmall = () => (
    <Spacing between="small">
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
    </Spacing>
);

const childrenSpacingBase = () => (
    <Spacing between="base">
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
    </Spacing>
);

const childrenSpacingMedium = () => (
    <Spacing between="medium">
        <BorderElement>children medium spacing</BorderElement>
        <BorderElement>children medium spacing</BorderElement>
        <BorderElement>children medium spacing</BorderElement>
        <BorderElement>children medium spacing</BorderElement>
        <BorderElement>children medium spacing</BorderElement>
        <BorderElement>children medium spacing</BorderElement>
    </Spacing>
);

const childrenSpacingLarge = () => (
    <Spacing between="large">
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
    </Spacing>
);

const childrenSpacingXLarge = () => (
    <Spacing between="x-large">
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
    </Spacing>
);

const nestedChildrenSpacingSmallInnerSpacingLarge = () => (
    <Spacing between="small">
        <BorderElement>
            <Spacing vertical="large" horizontal="large">
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing vertical="large" horizontal="large">
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    </Spacing>
);

const nestedOutsideSpacingLargeInnerSpacingBase = () => (
    <div>
        <Spacing below="large">
            <BorderElement>
                <Spacing vertical="base" horizontal="base">
                    Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                    hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                    buffalo ground round sirloin short loin ham hock.
                </Spacing>
            </BorderElement>
        </Spacing>
        <Spacing below="large">
            <BorderElement>
                <Spacing vertical="base" horizontal="base">
                    Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                    hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                    buffalo ground round sirloin short loin ham hock.
                </Spacing>
            </BorderElement>
        </Spacing>
    </div>
);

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
    {
        category: 'Default',
        name: 'Default',
        component: defaultSpacing,
    },
    {

        category: 'Single override',
        name:  'Top tiny, inside vertical large',
        component: singleOverrideSpacing,
    },
    {
        category: 'Single',
        name: 'Top tiny',
        component: topTinySpacing,
    },
    {
        category: 'Single',
        name: 'Top Small',
        component: topSmallSpacing,
    },
    {
        category: 'Single',
        name: 'Top Base',
        component: topBaseSpacing,
    },
    {
        category: 'Single',
        name: 'Top Medium',
        component: topMediumSpacing,
    },
    {
        category: 'Single',
        name: 'Top large',
        component: topLargeSpacing,
    },
    {
        category: 'Single',
        name: 'Top X large',
        component: topXLargeSpacing,
    },

    {
        category: 'Single',
        name: 'Top XX large',
        component: topXXLargeSpacing,
    },
    // right
    {
        category: 'Single',
        name: 'Right tiny',
        component: rightTinySpacing,
    },
    {
        category: 'Single',
        name: 'Right Small',
        component: rightSmallSpacing,
    },
    {
        category: 'Single',
        name: 'Right Base',
        component: rightBaseSpacing,
    },
    {
        category: 'Single',
        name: 'Right Medium',
        component: rightMediumSpacing,
    },
    {
        category: 'Single',
        name: 'Right large',
        component: rightLargeSpacing,
    },
    {
        category: 'Single',
        name: 'Right X large',
        component: rightXLargeSpacing,
    },
    {
        category: 'Single',
        name: 'Right XX large',
        component: rightXXLargeSpacing,
    },
    // bottom
    {
        category: 'Single',
        name: 'Bottom tiny',
        component: bottomTinySpacing,
    },
    {
        category: 'Single',
        name: 'Bottom Small',
        component: bottomSmallSpacing,
    },
    {
        category: 'Single',
        name: 'Bottom Base',
        component: bottomBaseSpacing,
    },
    {
        category: 'Single',
        name: 'Bottom Medium',
        component: bottomMediumSpacing,
    },
    {
        category: 'Single',
        name: 'Bottom large',
        component: bottomLargeSpacing,
    },
    {
        category: 'Single',
        name: 'Bottom X large',
        component: bottomXLargeSpacing,
    },
    {
        category: 'Single',
        name: 'Bottom XX large',
        component: bottomXXLargeSpacing,
    },
    // left
    {
        category: 'Single',
        name: 'Left tiny',
        component: leftTinySpacing,
    },
    {
        category: 'Single',
        name: 'Left Small',
        component: leftSmallSpacing,
    },
    {
        category: 'Single',
        name: 'Left Base',
        component: leftBaseSpacing,
    },
    {
        category: 'Single',
        name: 'Left Medium',
        component: leftMediumSpacing,
    },
    {
        category: 'Single',
        name: 'Left large',
        component: leftLargeSpacing,
    },
    {
        category: 'Single',
        name: 'Left X large',
        component: leftXLargeSpacing,
    },

    {
        category: 'Single',
        name: 'Left XX large',
        component: leftXXLargeSpacing,
    },

    // inside
    {
        category: 'Inside',
        name: 'Inside spacing: tiny',
        component: insideSpacingTiny,
    },
    {
        category: 'Inside',
        name: 'Inside spacing: small',
        component: insideSpacingSmall,
    },
    {
        category: 'Inside',
        name: 'Inside spacing: base',
        component: insideSpacingBase,
    },
    {
        category: 'Inside',
        name: 'Inside spacing: medium',
        component: insideSpacingMedium,
    },
    {
        category: 'Inside',
        name: 'Inside spacing: large',
        component: insideSpacingLarge,
    },
    {
        category: 'Inside',
        name: 'Inside spacing: x-large',
        component: insideSpacingXLarge,
    },
    {
        category: 'Inside',
        name: 'Inside spacing: xx-large',
        component: insideSpacingXXLarge,
    },
    {
        category: 'Inside',
        name: 'Inside spacing: none',
        component: insideSpacingNone,
    },
    {
        category: 'Inside horizontal',
        name: 'Inside horizontal spacing: tiny',
        component: insideHorizontalSpacingTiny,
    },
    {
        category: 'Inside horizontal',
        name: 'Inside horizontal spacing: small',
        component: insideHorizontalSpacingSmall,
    },
    {
        category: 'Inside horizontal',
        name: 'Inside horizontal spacing: base',
        component: insideHorizontalSpacingBase,
    },
    {
        category: 'Inside horizontal',
        name: 'Inside horizontal spacing: medium',
        component: insideHorizontalSpacingMedium,
    },
    {
        category: 'Inside horizontal',
        name: 'Inside horizontal spacing: large',
        component: insideHorizontalSpacingLarge,
    },
    {
        category: 'Inside horizontal',
        name: 'Inside horizontal spacing: x-large',
        component: insideHorizontalSpacingXLarge,
    },
    {
        category: 'Inside horizontal',
        name: 'Inside horizontal spacing: xx-large',
        component: insideHorizontalSpacingXXLarge,
    },
    {
        category: 'Inside horizontal',
        name: 'Inside horizontal spacing: none',
        component: insideHorizontalSpacingNone,
    },
    {
        category: 'Inside vertical',
        name: 'Inside vertical spacing: tiny',
        component: insideVerticalSpacingTiny,
    },
    {
        category: 'Inside vertical',
        name: 'Inside vertical spacing: small',
        component: insideVerticalSpacingSmall,
    },
    {
        category: 'Inside vertical',
        name: 'Inside vertical spacing: base',
        component: insideVerticalSpacingBase,
    },
    {
        category: 'Inside vertical',
        name: 'Inside vertical spacing: medium',
        component: insideVerticalSpacingMedium,
    },
    {
        category: 'Inside vertical',
        name: 'Inside vertical spacing: large',
        component: insideVerticalSpacingLarge,
    },
    {
        category: 'Inside vertical',
        name: 'Inside vertical spacing: x-large',
        component: insideVerticalSpacingXLarge,
    },
    {
        category: 'Inside vertical',
        name: 'Inside vertical spacing: xx-large',
        component: insideVerticalSpacingXXLarge,
    },
    {
        category: 'Inside vertical',
        name: 'Inside vertical spacing: none',
        component: insideVerticalSpacingNone,
    },
    {
        category: 'Inside mixed',
        name: 'Inside spacing: large horizontal and small vertical',
        component: insideSpacingLargeSmall,
    },
    {
        category: 'Inside mixed',
        name: 'Inside spacing: base horizontal and medium vertical',
        component: insideSpacingBaseMedium,
    },
    {
        category: 'Outside',
        name: 'Outside spacing: tiny',
        component: outsideSpacingTiny,
    },
    {
        category: 'Outside',
        name: 'Outside spacing: small',
        component: outsideSpacingSmall,
    },
    {
        category: 'Outside',
        name: 'Outside spacing: base',
        component: outsideSpacingBase,
    },
    {
        category: 'Outside',
        name: 'Outside spacing: medium',
        component: outsideSpacingMedium,
    },
    {
        category: 'Outside',
        name: 'Outside spacing: large',
        component: outsideSpacingLarge,
    },
    {
        category: 'Outside',
        name: 'Outside spacing: x-large',
        component: outsideSpacingXLarge,
    },
    {
        category: 'Outside',
        name: 'Outside spacing: xx-large',
        component: outsideSpacingXXLarge,
    },
    {
        category: 'Outside',
        name: 'Outside spacing: none',
        component: outsideSpacingNone,
    },
    {
        category: 'Children',
        name: 'Children spacing: tiny',
        component: childrenSpacingTiny,
    },
    {
        category: 'Children',
        name: 'Children spacing: small',
        component: childrenSpacingSmall,
    },
    {
        category: 'Children',
        name: 'Children spacing: base',
        component: childrenSpacingBase,
    },
    {
        category: 'Children',
        name: 'Children spacing: medium',
        component: childrenSpacingMedium,
    },
    {
        category: 'Children',
        name: 'Children spacing: large',
        component: childrenSpacingLarge,
    },
    {
        category: 'Children',
        name: 'Children spacing: x-large',
        component: childrenSpacingXLarge,
    },
    {
        category: 'Children',
        name: 'Nested spacing: Children spacing: small + inner spacing: large',
        component: nestedChildrenSpacingSmallInnerSpacingLarge,
    },
    {
        category: 'Children',
        name: 'Nested spacing: Outside spacing: large + inner spacing: base',
        component: nestedOutsideSpacingLargeInnerSpacingBase,
    },
    {
        category: 'Conditional',
        name: 'Outside toggle',
        component: toggleNoneSpacing,
    },
];

export {examples};
