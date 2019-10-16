import React, {Component, useState} from 'react';
import {Spacing} from '../src';
import {Divider} from '@cmds/divider';


const BorderElement = ({children}) => <div style={{border: `1px solid forestgreen`, backgroundColor: 'peachpuff'}}>{children}</div>;


const toggleNoneSpacing = () => {
    const [isActive, setActive] = useState(true);

    return (
        <BorderElement>
            <Spacing outsideSize={isActive ? 'large' : 'none'}>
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


const defaultSpacing = () => (
    <BorderElement>
        <Spacing>Good morning!</Spacing>
    </BorderElement>
);

const insideSpacingTiny = () => (
    <BorderElement>
        <Spacing insideVerticalSize="tiny" insideHorizontalSize="tiny">
            inside tiny spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingSmall = () => (
    <BorderElement>
        <Spacing insideVerticalSize="small" insideHorizontalSize="small">
            inside small spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingBase = () => (
    <BorderElement>
        <Spacing insideVerticalSize="base" insideHorizontalSize="base">
            inside base spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingMedium = () => (
    <BorderElement>
        <Spacing insideVerticalSize="medium" insideHorizontalSize="medium">
            inside medium spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingLarge = () => (
    <BorderElement>
        <Spacing insideVerticalSize="large" insideHorizontalSize="large">
            inside large spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingXLarge = () => (
    <BorderElement>
        <Spacing insideVerticalSize="x-large" insideHorizontalSize="x-large">
            inside x-large spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingXXLarge = () => (
    <BorderElement>
        <Spacing insideVerticalSize="xx-large" insideHorizontalSize="xx-large">
            inside xx-large spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingNone = () => (
    <BorderElement>
        <Spacing insideVerticalSize="none" insideHorizontalSize="none">
            inside none spacing
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingTiny = () => (
    <BorderElement>
        <Spacing insideHorizontalSize="tiny">
            <strong>inside horizontal tiny spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingSmall = () => (
    <BorderElement>
        <Spacing insideHorizontalSize="small">
            <strong>inside horizontal small spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingBase = () => (
    <BorderElement>
        <Spacing insideHorizontalSize="base">
            <strong>inside horizontal base spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingMedium = () => (
    <BorderElement>
        <Spacing insideHorizontalSize="medium">
            <strong>inside horizontal medium spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingLarge = () => (
    <BorderElement>
        <Spacing insideHorizontalSize="large">
            <strong>inside horizontal large spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingXLarge = () => (
    <BorderElement>
        <Spacing insideHorizontalSize="x-large">
            <strong>inside horizontal x-large</strong> spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingXXLarge = () => (
    <BorderElement>
        <Spacing insideHorizontalSize="xx-large">
            <strong>inside horizontal xx-large</strong> spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingNone = () => (
    <BorderElement>
        <Spacing insideHorizontalSize="none">
            <strong>inside horizontal none spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingTiny = () => (
    <BorderElement>
        <Spacing insideVerticalSize="tiny">
            <strong>inside vertical tiny spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingSmall = () => (
    <BorderElement>
        <Spacing insideVerticalSize="small">
            <strong>inside vertical small spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingBase = () => (
    <BorderElement>
        <Spacing insideVerticalSize="base">
            <strong>inside vertical base spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingMedium = () => (
    <BorderElement>
        <Spacing insideVerticalSize="medium">
            <strong>inside vertical large spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingLarge = () => (
    <BorderElement>
        <Spacing insideVerticalSize="large">
            <strong>inside vertical large spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingXLarge = () => (
    <BorderElement>
        <Spacing insideVerticalSize="x-large">
            <strong>inside vertical x-large spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingXXLarge = () => (
    <BorderElement>
        <Spacing insideVerticalSize="xx-large">
            <strong>inside vertical xx-large spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingNone = () => (
    <BorderElement>
        <Spacing insideVerticalSize="none">
            <strong>inside vertical none spacing</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideSpacingLargeSmall = () => (
    <BorderElement>
        <Spacing insideVerticalSize="large" insideHorizontalSize="small">
            <strong>inside large (vertical) and small (horizontal)</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideSpacingBaseMedium = () => (
    <BorderElement>
        <Spacing insideVerticalSize="base" insideHorizontalSize="medium">
            <strong>inside base (vertical) and medium (horizontal)</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const outsideSpacingTiny = () => (
    <div>
        <Spacing outsideSize="tiny">
            <BorderElement>outside tiny spacing</BorderElement>
        </Spacing>
        <Spacing outsideSize="tiny">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingSmall = () => (
    <div>
        <Spacing outsideSize="small">
            <BorderElement>outside small spacing</BorderElement>
        </Spacing>
        <Spacing outsideSize="small">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingBase = () => (
    <div>
        <Spacing outsideSize="base">
            <BorderElement>outside base spacing</BorderElement>
        </Spacing>
        <Spacing outsideSize="base">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingMedium = () => (
    <div>
        <Spacing outsideSize="medium">
            <BorderElement>outside medium spacing</BorderElement>
        </Spacing>
        <Spacing outsideSize="medium">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingLarge = () => (
    <div>
        <Spacing outsideSize="large">
            <BorderElement>outside large spacing</BorderElement>
        </Spacing>
        <Spacing outsideSize="large">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingXLarge = () => (
    <div>
        <Spacing outsideSize="x-large">
            <BorderElement>outside x-large spacing</BorderElement>
        </Spacing>
        <Spacing outsideSize="x-large">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingXXLarge = () => (
    <div>
        <Spacing outsideSize="xx-large">
            <BorderElement>outside xx-large spacing</BorderElement>
        </Spacing>
        <Spacing outsideSize="xx-large">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingNone = () => (
    <div>
        <Spacing outsideSize="none">
            <BorderElement>outside none spacing</BorderElement>
        </Spacing>
        <Spacing outsideSize="none">
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const childrenSpacingTiny = () => (
    <Spacing childrenSize="tiny">
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
    </Spacing>
);

const childrenSpacingSmall = () => (
    <Spacing childrenSize="small">
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
    </Spacing>
);

const childrenSpacingBase = () => (
    <Spacing childrenSize="base">
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
    </Spacing>
);

const childrenSpacingMedium = () => (
    <Spacing childrenSize="medium">
        <BorderElement>children medium spacing</BorderElement>
        <BorderElement>children medium spacing</BorderElement>
        <BorderElement>children medium spacing</BorderElement>
        <BorderElement>children medium spacing</BorderElement>
        <BorderElement>children medium spacing</BorderElement>
        <BorderElement>children medium spacing</BorderElement>
    </Spacing>
);

const childrenSpacingLarge = () => (
    <Spacing childrenSize="large">
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
    </Spacing>
);

const childrenSpacingXLarge = () => (
    <Spacing childrenSize="x-large">
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
    </Spacing>
);

const nestedChildrenSpacingSmallInnerSpacingLarge = () => (
    <Spacing childrenSize="small">
        <BorderElement>
            <Spacing insideVerticalSize="large" insideHorizontalSize="large">
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing insideVerticalSize="large" insideHorizontalSize="large">
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    </Spacing>
);

const nestedOutsideSpacingLargeInnerSpacingBase = () => (
    <div>
        <Spacing outsideSize="large">
            <BorderElement>
                <Spacing insideVerticalSize="base" insideHorizontalSize="base">
                    Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                    hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                    buffalo ground round sirloin short loin ham hock.
                </Spacing>
            </BorderElement>
        </Spacing>
        <Spacing outsideSize="large">
            <BorderElement>
                <Spacing insideVerticalSize="base" insideHorizontalSize="base">
                    Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                    hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                    buffalo ground round sirloin short loin ham hock.
                </Spacing>
            </BorderElement>
        </Spacing>
    </div>
);

const oldInsideSpacing = () => (
    <div>
        <BorderElement>
            <Spacing type="inside" size="tiny">
                <strong>tiny size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside" size="small">
                <strong>small size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside" size="base">
                <strong>base size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside" size="medium">
                <strong>medium size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside" size="large">
                <strong>large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside" size="x-large">
                <strong>x-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside" size="xx-large">
                <strong>xx-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    </div>
);

const oldInsideVerticalSpacing = () => (
    <div>
        <BorderElement>
            <Spacing type="inside-vertical" size="tiny">
                <strong>tiny size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside-vertical" size="small">
                <strong>small size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside-vertical" size="base">
                <strong>base size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside-vertical" size="medium">
                <strong>medium size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside-vertical" size="large">
                <strong>large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside-vertical" size="x-large">
                <strong>x-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside-vertical" size="xx-large">
                <strong>xx-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    </div>
);

const oldInsideHorizontalSpacing = () => (
    <div>
        <BorderElement>
            <Spacing type="inside-horizontal" size="tiny">
                <strong>tiny size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside-horizontal" size="small">
                <strong>small size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside-horizontal" size="base">
                <strong>base size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside-horizontal" size="medium">
                <strong>medium size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside-horizontal" size="large">
                <strong>large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside-horizontal" size="x-large">
                <strong>x-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing type="inside-horizontal" size="xx-large">
                <strong>xx-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    </div>
);

const oldOutsideSpacing = () => (
    <div>
        <Spacing type="outside" size="tiny">
            <BorderElement>
                <strong>tiny size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
        <Spacing type="outside" size="small">
            <BorderElement>
                <strong>small size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
        <Spacing type="outside" size="base">
            <BorderElement>
                <strong>base size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
        <Spacing type="outside" size="medium">
            <BorderElement>
                <strong>medium size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
        <Spacing type="outside" size="large">
            <BorderElement>
                <strong>large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
        <Spacing type="outside" size="x-large">
            <BorderElement>
                <strong>x-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
        <Spacing type="outside" size="xx-large">
            <BorderElement>
                <strong>xx-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
    </div>
);

const oldChildrenSpacing = () => (
    <div>
        <Spacing type="children" size="tiny">
            <BorderElement>
                <strong>tiny size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>tiny size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>tiny size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
        <Divider spacing="medium" />
        <Spacing type="children" size="small">
            <BorderElement>
                <strong>small size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>small size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>small size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
        <Divider spacing="medium" />
        <Spacing type="children" size="base">
            <BorderElement>
                <strong>base size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>base size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>base size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
        <Divider spacing="medium" />
        <Spacing type="children" size="medium">
            <BorderElement>
                <strong>medium size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>medium size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>medium size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
        <Divider spacing="medium" />
        <Spacing type="children" size="large">
            <BorderElement>
                <strong>large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
        <Divider spacing="medium" />
        <Spacing type="children" size="x-large">
            <BorderElement>
                <strong>x-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>x-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>x-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
        <Divider spacing="medium" />
        <Spacing type="children" size="xx-large">
            <BorderElement>
                <strong>xx-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>xx-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
            <BorderElement>
                <strong>xx-large size</strong> Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </BorderElement>
        </Spacing>
    </div>
);

const examples = [
    {
        category: 'Default',
        name: 'Default',
        component: defaultSpacing,
    },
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
    {
        category: '🕰 legacy shit',
        name: 'Inside spacing',
        component: oldInsideSpacing,
    },
    {
        category: '🕰 legacy shit',
        name: 'Inside vertical spacing',
        component: oldInsideVerticalSpacing,
    },
    {
        category: '🕰 legacy shit',
        name: 'Inside horizontal spacing',
        component: oldInsideHorizontalSpacing,
    },
    {
        category: '🕰 legacy shit',
        name: 'Outside spacing',
        component: oldOutsideSpacing,
    },
    {
        category: '🕰 legacy shit',
        name: 'Children spacing',
        component: oldChildrenSpacing,
    },
];

export {examples};
