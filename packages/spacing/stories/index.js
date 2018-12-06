import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {Spacing} from '../src/index.js';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

const BorderElement = ({children}) => (
    <div style={{border: `1px solid forestgreen`, backgroundColor: 'peachpuff'}}>{children}</div>
);

storiesOf('Spacing', module)
    .add('default', () => (
        <BorderElement>
            <Spacing>
                Good morning!
            </Spacing>
        </BorderElement>
    ))
;

storiesOf('Inside spacing', module)
    .add('inside spacing: tiny', () => (
        <BorderElement>
            <Spacing
                size="tiny"
                type="inside"
            >
                inside tiny spacing
            </Spacing>
        </BorderElement>
    ))
    .add('inside spacing: small', () => (
        <BorderElement>
            <Spacing
                size="small"
                type="inside"
            >
                inside small spacing
            </Spacing>
        </BorderElement>
    ))
    .add('inside spacing: base', () => (
        <BorderElement>
            <Spacing
                size="base"
                type="inside"
            >
                inside base spacing
            </Spacing>
        </BorderElement>
    ))
    .add('inside spacing: large', () => (
        <BorderElement>
            <Spacing
                size="large"
                type="inside"
            >
                inside large spacing
            </Spacing>
        </BorderElement>
    ))
    .add('inside spacing: x-large', () => (
        <BorderElement>
            <Spacing
                size="x-large"
                type="inside"
            >
                inside x-large spacing
            </Spacing>
        </BorderElement>
    ))
;

storiesOf('Inside horizontal spacing', module)
    .add('inside horizontal spacing: tiny', () => (
        <BorderElement>
            <Spacing
                size="tiny"
                type="inside-horizontal"
            >
                inside horizontal tiny spacing
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    ))
    .add('inside horizontal spacing: small', () => (
        <BorderElement>
            <Spacing
                size="small"
                type="inside-horizontal"
            >
                inside horizontal small spacing
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    ))
    .add('inside horizontal spacing: base', () => (
        <BorderElement>
            <Spacing
                size="base"
                type="inside-horizontal"
            >
                inside horizontal base spacing
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    ))
    .add('inside horizontal spacing: large', () => (
        <BorderElement>
            <Spacing
                size="large"
                type="inside-horizontal"
            >
                inside horizontal large spacing
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    ))
    .add('inside horizontal spacing: x-large', () => (
        <BorderElement>
            <Spacing
                size="x-large"
                type="inside-horizontal"
            >
                inside horizontal x-large spacing
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    ))
;

storiesOf('Inside vertical spacing', module)
    .add('inside vertical spacing: tiny', () => (
        <BorderElement>
            <Spacing
                size="tiny"
                type="inside-vertical"
            >
                inside vertical tiny spacing
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    ))
    .add('inside vertical spacing: small', () => (
        <BorderElement>
            <Spacing
                size="small"
                type="inside-vertical"
            >
                inside vertical small spacing
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    ))
    .add('inside vertical spacing: base', () => (
        <BorderElement>
            <Spacing
                size="base"
                type="inside-vertical"
            >
                inside vertical base spacing
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    ))
    .add('inside vertical spacing: large', () => (
        <BorderElement>
            <Spacing
                size="large"
                type="inside-vertical"
            >
                inside vertical large spacing
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    ))
    .add('inside vertical spacing: x-large', () => (
        <BorderElement>
            <Spacing
                size="x-large"
                type="inside-vertical"
            >
                inside vertical x-large spacing
                Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
            </Spacing>
        </BorderElement>
    ))
;

storiesOf('Outside spacing', module)
    .add('outside spacing: tiny', () => (
        <div>
            <Spacing
                size="tiny"
                type="outside"
            >
                <BorderElement>
                    outside tiny spacing
                </BorderElement>
            </Spacing>
            <Spacing
                size="tiny"
                type="outside"
            >
                <BorderElement>
                    next element
                </BorderElement>
            </Spacing>
        </div>
    ))
    .add('outside spacing: small', () => (
        <div>
            <Spacing
                size="small"
                type="outside"
            >
                <BorderElement>
                    outside small spacing
                </BorderElement>
            </Spacing>
            <Spacing
                size="small"
                type="outside"
            >
                <BorderElement>
                    next element
                </BorderElement>
            </Spacing>
        </div>
    ))
    .add('outside spacing: base', () => (
        <div>
            <Spacing
                size="base"
                type="outside"
            >
                <BorderElement>
                    outside base spacing
                </BorderElement>
            </Spacing>
            <Spacing
                size="base"
                type="outside"
            >
                <BorderElement>
                    next element
                </BorderElement>
            </Spacing>
        </div>
    ))
    .add('outside spacing: large', () => (
        <div>
            <Spacing
                size="large"
                type="outside"
            >
                <BorderElement>
                    outside large spacing
                </BorderElement>
            </Spacing>
            <Spacing
                size="large"
                type="outside"
            >
                <BorderElement>
                    next element
                </BorderElement>
            </Spacing>
        </div>
    ))
    .add('outside spacing: x-large', () => (
        <div>
            <Spacing
                size="x-large"
                type="outside"
            >
                <BorderElement>
                    outside x-large spacing
                </BorderElement>
            </Spacing>
            <Spacing
                size="x-large"
                type="outside"
            >
                <BorderElement>
                    next element
                </BorderElement>
            </Spacing>
        </div>
    ))
;

storiesOf('Children spacing', module)
    .add('children spacing: tiny', () => (
        <Spacing
            size="tiny"
            type="children"
        >
            <BorderElement>
                children tiny spacing
            </BorderElement>
            <BorderElement>
                children tiny spacing
            </BorderElement>
            <BorderElement>
                children tiny spacing
            </BorderElement>
            <BorderElement>
                children tiny spacing
            </BorderElement>
            <BorderElement>
                children tiny spacing
            </BorderElement>
            <BorderElement>
                children tiny spacing
            </BorderElement>
        </Spacing>
    ))
    .add('children spacing: small', () => (
        <Spacing
            size="small"
            type="children"
        >
            <BorderElement>
                children small spacing
            </BorderElement>
            <BorderElement>
                children small spacing
            </BorderElement>
            <BorderElement>
                children small spacing
            </BorderElement>
            <BorderElement>
                children small spacing
            </BorderElement>
            <BorderElement>
                children small spacing
            </BorderElement>
            <BorderElement>
                children small spacing
            </BorderElement>
        </Spacing>
    ))
    .add('children spacing: base', () => (
        <Spacing
            size="base"
            type="children"
        >
            <BorderElement>
                children base spacing
            </BorderElement>
            <BorderElement>
                children base spacing
            </BorderElement>
            <BorderElement>
                children base spacing
            </BorderElement>
            <BorderElement>
                children base spacing
            </BorderElement>
            <BorderElement>
                children base spacing
            </BorderElement>
            <BorderElement>
                children base spacing
            </BorderElement>
        </Spacing>
    ))
    .add('children spacing: large', () => (
        <Spacing
            size="large"
            type="children"
        >
            <BorderElement>
                children large spacing
            </BorderElement>
            <BorderElement>
                children large spacing
            </BorderElement>
            <BorderElement>
                children large spacing
            </BorderElement>
            <BorderElement>
                children large spacing
            </BorderElement>
            <BorderElement>
                children large spacing
            </BorderElement>
            <BorderElement>
                children large spacing
            </BorderElement>
        </Spacing>
    ))
    .add('children spacing: x-large', () => (
        <Spacing
            size="x-large"
            type="children"
        >
            <BorderElement>
                children x-large spacing
            </BorderElement>
            <BorderElement>
                children x-large spacing
            </BorderElement>
            <BorderElement>
                children x-large spacing
            </BorderElement>
            <BorderElement>
                children x-large spacing
            </BorderElement>
            <BorderElement>
                children x-large spacing
            </BorderElement>
            <BorderElement>
                children x-large spacing
            </BorderElement>
        </Spacing>
    ))
;

storiesOf('Nested spacing', module)
    .add('children spacing: small + inner spacing: large', () => (
        <Spacing
            size="small"
            type="children"
        >
            <BorderElement>
                <Spacing
                    size="large"
                >
                    Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
                </Spacing>
            </BorderElement>
            <BorderElement>
                <Spacing
                    size="large"
                >
                    Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
                </Spacing>
            </BorderElement>
        </Spacing>
    ))
    .add('outside spacing: large + inner spacing: base', () => (
        <div>
            <Spacing
                size="large"
                type="outside"
            >
                <BorderElement>
                    <Spacing
                        size="base"
                    >
                        Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
                    </Spacing>
                </BorderElement>
            </Spacing>
            <Spacing
                size="large"
                type="outside"
            >
                <BorderElement>
                    <Spacing
                        size="base"
                    >
                        Bacon ipsum dolor amet cupim ball tip tenderloin frankfurter. Swine flank strip steak ground round. T-bone bresaola hamburger shank alcatra jerky. Frankfurter pork loin chicken tail, meatloaf jerky picanha turducken pastrami leberkas buffalo ground round sirloin short loin ham hock.
                    </Spacing>
                </BorderElement>
            </Spacing>
        </div>
    ))
;