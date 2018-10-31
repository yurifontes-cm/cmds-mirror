import React from 'react';

import {storiesOf} from '@storybook/react';

import {Banner} from '../src/index.js';
import {TickIcon} from '@cmds/icon';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('Banner', module)
    .add('default (unstyled)', () => (
        <Banner>
            Good morning.
        </Banner>
    ))
    .add('info', () => (
        <Banner appearance="info">
            Make sure you purchase a ticket for the lottery.
        </Banner>
    ))
    .add('success', () => (
        <Banner appearance="success">
            Congratulations. You have won.
        </Banner>
    ))
    .add('error', () => (
        <Banner appearance="error">
            Oh no, something has gone wrong.
        </Banner>
    ))
    .add('normal', () => (
        <Banner appearance="normal">
            What is lottery?
        </Banner>
    ))
    .add('new banner', () => (
        <Banner
            appearance="normal"
            accentColor="green"
        >
            <div className="cmds-grid cmds-grid--fluid">
                <div style={{color: '#70a438'}}>
                    <TickIcon isActive={true} size="28" />
                </div>
                <div className="c-banner__content">
                    <h2 className="c-banner__heading">Your card has been saved</h2>
                    <p>We have made a small authorization on your new card, but no funds were taken</p>
                </div>
            </div>
        </Banner>
    ));
