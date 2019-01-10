import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';

import {Spacing} from '../src/index.js';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const BorderElement = ({ children }) => <div style={{ border: `1px solid forestgreen`, backgroundColor: 'peachpuff' }}>{children}</div>;

const defaultSpacing = () => (
    <BorderElement>
        <Spacing>Good morning!</Spacing>
    </BorderElement>
);

const insideSpacingTiny = () => (
    <BorderElement>
        <Spacing
            size="tiny"
            type="inside"
        >
            inside tiny spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingSmall = () => (
    <BorderElement>
        <Spacing
            size="small"
            type="inside"
        >
            inside small spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingBase = () => (
    <BorderElement>
        <Spacing
            size="base"
            type="inside"
        >
            inside base spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingLarge = () => (
    <BorderElement>
        <Spacing
            size="large"
            type="inside"
        >
            inside large spacing
        </Spacing>
    </BorderElement>
);

const insideSpacingXLarge = () => (
    <BorderElement>
        <Spacing
            size="x-large"
            type="inside"
        >
            inside x-large spacing
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingTiny = () => (
    <BorderElement>
        <Spacing
            size="tiny"
            type="inside-horizontal"
        >
            inside horizontal tiny spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingSmall = () => (
    <BorderElement>
        <Spacing
            size="small"
            type="inside-horizontal"
        >
            inside horizontal small spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingBase = () => (
    <BorderElement>
        <Spacing
            size="base"
            type="inside-horizontal"
        >
            inside horizontal base spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingLarge = () => (
    <BorderElement>
        <Spacing
            size="large"
            type="inside-horizontal"
        >
            inside horizontal large spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideHorizontalSpacingXLarge = () => (
    <BorderElement>
        <Spacing
            size="x-large"
            type="inside-horizontal"
        >
            inside horizontal x-large spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingTiny = () => (
    <BorderElement>
        <Spacing
            size="tiny"
            type="inside-vertical"
        >
            inside horizontal tiny spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingSmall = () => (
    <BorderElement>
        <Spacing
            size="small"
            type="inside-vertical"
        >
            inside horizontal small spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingBase = () => (
    <BorderElement>
        <Spacing
            size="base"
            type="inside-vertical"
        >
            inside horizontal base spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingLarge = () => (
    <BorderElement>
        <Spacing
            size="large"
            type="inside-vertical"
        >
            inside horizontal large spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const insideVerticalSpacingXLarge = () => (
    <BorderElement>
        <Spacing
            size="x-large"
            type="inside-vertical"
        >
            inside horizontal x-large spacing Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground
            round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken
            pastrami leberkas buffalo ground round sirloin short loin ham hock.
        </Spacing>
    </BorderElement>
);

const outsideSpacingTiny = () => (
    <div>
        <Spacing
            size="tiny"
            type="outside"
        >
            <BorderElement>outside tiny spacing</BorderElement>
        </Spacing>
        <Spacing
            size="tiny"
            type="outside"
        >
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingSmall = () => (
    <div>
        <Spacing
            size="small"
            type="outside"
        >
            <BorderElement>outside small spacing</BorderElement>
        </Spacing>
        <Spacing
            size="small"
            type="outside"
        >
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingBase = () => (
    <div>
        <Spacing
            size="base"
            type="outside"
        >
            <BorderElement>outside base spacing</BorderElement>
        </Spacing>
        <Spacing
            size="base"
            type="outside"
        >
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingLarge = () => (
    <div>
        <Spacing
            size="large"
            type="outside"
        >
            <BorderElement>outside large spacing</BorderElement>
        </Spacing>
        <Spacing
            size="large"
            type="outside"
        >
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const outsideSpacingXLarge = () => (
    <div>
        <Spacing
            size="x-large"
            type="outside"
        >
            <BorderElement>outside x-large spacing</BorderElement>
        </Spacing>
        <Spacing
            size="x-large"
            type="outside"
        >
            <BorderElement>next element</BorderElement>
        </Spacing>
    </div>
);

const childrenSpacingTiny = () => (
    <Spacing
        size="tiny"
        type="children"
    >
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
        <BorderElement>children tiny spacing</BorderElement>
    </Spacing>
);

const childrenSpacingSmall = () => (
    <Spacing
        size="small"
        type="children"
    >
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
        <BorderElement>children small spacing</BorderElement>
    </Spacing>
);

const childrenSpacingBase = () => (
    <Spacing
        size="base"
        type="children"
    >
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
        <BorderElement>children base spacing</BorderElement>
    </Spacing>
);

const childrenSpacingLarge = () => (
    <Spacing
        size="large"
        type="children"
    >
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
        <BorderElement>children large spacing</BorderElement>
    </Spacing>
);

const childrenSpacingXLarge = () => (
    <Spacing
        size="x-large"
        type="children"
    >
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
        <BorderElement>children x-large spacing</BorderElement>
    </Spacing>
);

const nestedChildrenSpacingSmallInnerSpacingLarge = () => (
    <Spacing
        size="small"
        type="children"
    >
        <BorderElement>
            <Spacing size="large">
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
        <BorderElement>
            <Spacing size="large">
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas
                buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    </Spacing>
);

const nestedOutsideSpacingLargeInnerSpacingBase = () => (
    <div>
        <Spacing
            size="large"
            type="outside"
        >
            <BorderElement>
                <Spacing size="base">
                    Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                    hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami
                    leberkas buffalo ground round sirloin short loin ham hock.
                </Spacing>
            </BorderElement>
        </Spacing>
        <Spacing
            size="large"
            type="outside"
        >
            <BorderElement>
                <Spacing size="base">
                    Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola
                    hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami
                    leberkas buffalo ground round sirloin short loin ham hock.
                </Spacing>
            </BorderElement>
        </Spacing>
    </div>
);

const examples = [
    {
        name: 'Default',
        component: defaultSpacing
    },
    {
        name: 'Inside spacing: tiny',
        component: insideSpacingTiny
    },
    {
        name: 'Inside spacing: small',
        component: insideSpacingSmall
    },
    {
        name: 'Inside spacing: base',
        component: insideSpacingBase
    },
    {
        name: 'Inside spacing: large',
        component: insideSpacingLarge
    },
    {
        name: 'Inside spacing: x-large',
        component: insideSpacingXLarge
    },
    {
        name: 'Inside horizontal spacing: tiny',
        component: insideHorizontalSpacingTiny
    },
    {
        name: 'Inside horizontal spacing: small',
        component: insideHorizontalSpacingSmall
    },
    {
        name: 'Inside horizontal spacing: base',
        component: insideHorizontalSpacingBase
    },
    {
        name: 'Inside horizontal spacing: large',
        component: insideHorizontalSpacingLarge
    },
    {
        name: 'Inside horizontal spacing: x-large',
        component: insideHorizontalSpacingXLarge
    },
    {
        name: 'Inside vertical spacing: tiny',
        component: insideVerticalSpacingTiny
    },
    {
        name: 'Inside vertical spacing: small',
        component: insideVerticalSpacingSmall
    },
    {
        name: 'Inside vertical spacing: base',
        component: insideVerticalSpacingBase
    },
    {
        name: 'Inside vertical spacing: large',
        component: insideVerticalSpacingLarge
    },
    {
        name: 'Inside vertical spacing: x-large',
        component: insideVerticalSpacingXLarge
    },
    {
        name: 'Outside spacing: tiny',
        component: outsideSpacingTiny
    },
    {
        name: 'Outside spacing: small',
        component: outsideSpacingSmall
    },
    {
        name: 'Outside spacing: base',
        component: outsideSpacingBase
    },
    {
        name: 'Outside spacing: large',
        component: outsideSpacingLarge
    },
    {
        name: 'Outside spacing: x-large',
        component: outsideSpacingXLarge
    },
    {
        name: 'Children spacing: tiny',
        component: childrenSpacingTiny
    },
    {
        name: 'Children spacing: small',
        component: childrenSpacingSmall
    },
    {
        name: 'Children spacing: base',
        component: childrenSpacingBase
    },
    {
        name: 'Children spacing: large',
        component: childrenSpacingLarge
    },
    {
        name: 'Children spacing: x-large',
        component: childrenSpacingXLarge
    },
    {
        name: 'Nested spacing: Children spacing: small + inner spacing: large',
        component: nestedChildrenSpacingSmallInnerSpacingLarge
    },
    {
        name: 'Nested spacing: Outside spacing: large + inner spacing: base',
        component: nestedOutsideSpacingLargeInnerSpacingBase
    }
];

export { Preview };
