import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {StatusBadge} from '../src/index.js';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

const BadgeWrapper = ({children}) => (
    <div style={{height: '24px', lineHeight: '1'}}>
        {children}
    </div>
);

storiesOf('StatusBadge', module).add('default (empty)', () => (
    <div
            style={
                {
                    margin: '5rem',
                }
            }
        >
        <BadgeWrapper><StatusBadge id="default" /></BadgeWrapper>
    </div>
));

storiesOf('StatusBadge', module).add('neutral with value', () => (
    <BadgeWrapper>
        <StatusBadge
            badgeValue={0}
            id="neutral-value"
        />
    </BadgeWrapper>
));

storiesOf('StatusBadge', module).add('positive with growth', () => (
    <BadgeWrapper>
        <StatusBadge
            id="positive-growth"
            result="growth"
            status="positive"
        />
    </BadgeWrapper>
));

storiesOf('StatusBadge', module).add('positive with reduction', () => (
    <BadgeWrapper>
        <StatusBadge
            id="positive-reduction"
            result="reduction"
            status="positive"
        />
    </BadgeWrapper>
));

storiesOf('StatusBadge', module).add('positive with growth value', () => (
    <BadgeWrapper>
        <StatusBadge
            id="positive-growth-value"
            result="growth"
            status="positive"
            badgeValue={3.999}
        />
    </BadgeWrapper>
));

storiesOf('StatusBadge', module).add('positive with reduction value', () => (
    <BadgeWrapper>
        <StatusBadge
            id="positive-reduction-value"
            result="reduction"
            status="positive"
            badgeValue={3.5}
        />
    </BadgeWrapper>
));

storiesOf('StatusBadge', module).add('negative with growth', () => (
    <BadgeWrapper>
        <StatusBadge
            id="negative-growth"
            result="growth"
            status="negative"
        />
    </BadgeWrapper>
));

storiesOf('StatusBadge', module).add('negative with reduction', () => (
    <BadgeWrapper>
        <StatusBadge
            id="negative-reduction"
            result="reduction"
            status="negative"
        />
    </BadgeWrapper>
));

storiesOf('StatusBadge', module).add('negative with growth value', () => (
    <BadgeWrapper>
        <StatusBadge
            id="negative-growth-value"
            result="growth"
            status="negative"
            badgeValue={50.3}
        />
    </BadgeWrapper>
));

storiesOf('StatusBadge', module).add('negative with reduction value', () => (
    <BadgeWrapper>
        <StatusBadge
            id="negative-reduction-value"
            result="reduction"
            status="negative"
            badgeValue={50.3}
        />
    </BadgeWrapper>
));

storiesOf('StatusBadge', module).add('change tooltip position (only when there is no value)', () => (
    <div
        style={
            {
                margin: '15rem',
            }
        }
    >
        <BadgeWrapper>
            <StatusBadge
                id="tooltip-position"
                tooltipPosition="top-center"
            />
        </BadgeWrapper>
    </div>
));
