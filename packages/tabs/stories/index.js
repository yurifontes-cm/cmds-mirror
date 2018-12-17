import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {Tabs, Tab} from '../src/index.js';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('Tabs', module)
    .add('default', () => (
        <Tabs label="UI Services">
            <Tab
                id="ryan"
                supplementaryText="2017"
                title="Ryan Yu"
            >Ryan likes basketball</Tab>
            <Tab
                id="chris"
                supplementaryText="2015"
                title="Chris Wright"
            >Chris likes avocado</Tab>
            <Tab
                id="georgie"
                supplementaryText="2015"
                title="Georgie Cooke"
            >Georgie likes orange</Tab>
        </Tabs>
    ))
    .add('no supp text', () => (
        <Tabs label="UI Services">
            <Tab
                id="ryan"
                title="Ryan Yu"
            >Ryan likes basketball</Tab>
            <Tab
                id="chris"
                title="Chris Wright"
            >Chris likes avocado</Tab>
            <Tab
                id="georgie"
                title="Georgie Cooke"
            >Georgie likes orange</Tab>
        </Tabs>
    ));
