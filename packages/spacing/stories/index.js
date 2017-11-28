import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import '../../../storybook/common.scss';
import {Spacing} from '../src/index.js';

const BackgroundElement = ({color = '#ddd', children}) => <div style={{background: color}}>{children}</div>;

const BorderElement = ({color = '#333', children}) => <div style={{border: `1px solid ${color}`}}>{children}</div>;

storiesOf('Spacing', module).add('Inner x-small', () => (
    <div className="example">
        <BackgroundElement>
            <Spacing inner="x-small">
                <BorderElement>x-small</BorderElement>
            </Spacing>
        </BackgroundElement>
    </div>
));

storiesOf('Spacing', module).add('Inner small', () => (
    <div className="example">
        <BackgroundElement>
            <Spacing inner="small">
                <BorderElement>Small</BorderElement>
            </Spacing>
        </BackgroundElement>
    </div>
));

storiesOf('Spacing', module).add('Inner large', () => (
    <div className="example">
        <BackgroundElement>
            <Spacing inner="large">
                <BorderElement>Large</BorderElement>
            </Spacing>
        </BackgroundElement>
    </div>
));

storiesOf('Spacing', module).add('Inner x-large', () => (
    <div className="example">
        <BackgroundElement>
            <Spacing inner="x-large">
                <BorderElement>x-large</BorderElement>
            </Spacing>
        </BackgroundElement>
    </div>
));

storiesOf('Spacing', module).add('Inner 2x-large', () => (
    <div className="example">
        <BackgroundElement>
            <Spacing inner="2x-large">
                <BorderElement>2x-large</BorderElement>
            </Spacing>
        </BackgroundElement>
    </div>
));

storiesOf('Spacing', module).add('Inner 3x-large', () => (
    <div className="example">
        <BackgroundElement>
            <Spacing inner="3x-large">
                <BorderElement>3x-large</BorderElement>
            </Spacing>
        </BackgroundElement>
    </div>
));

storiesOf('Spacing', module).add('Inner 4x-large', () => (
    <div className="example">
        <BackgroundElement>
            <Spacing inner="4x-large">
                <BorderElement>4x-large</BorderElement>
            </Spacing>
        </BackgroundElement>
    </div>
));

storiesOf('Spacing', module).add('Inner 5x-large', () => (
    <div className="example">
        <BackgroundElement>
            <Spacing inner="5x-large">
                <BorderElement>5x-large</BorderElement>
            </Spacing>
        </BackgroundElement>
    </div>
));
