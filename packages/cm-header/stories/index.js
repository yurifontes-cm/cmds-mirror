import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {CmHeader} from '../src/index.js';
import '@cm-utils/polyfills';
import '../../../storybook/common.scss';

const clients = [
    {
        id: '123',
        name: 'Bob\'s trucks',
    },
    {
        id: '234',
        name: 'Testy mc test',
    },
];

storiesOf('CmHeader', module).add('default', () => <CmHeader email="chrisw@campaignmonitor.com" />);

storiesOf('CmHeader', module).add('direct with different active', () => <CmHeader active="automation"
email="chrisw@campaignmonitor.com" />);


storiesOf('CmHeader', module).add('agency', () => (
    <CmHeader accountType="agency"
        email="chrisw@campaignmonitor.com"
        name="Chris"
        siteName="Chris Wright design"
    />
));

storiesOf('CmHeader', module).add('agency light', () => (
    <CmHeader accountType="agency"
        backgroundColor="#fff"
        clients={clients}
        email="chrisw@campaignmonitor.com"
        name="Chris"
        siteName="Chris Wright design"
    />
));

storiesOf('CmHeader', module).add('agency dark', () => (
    <CmHeader
        accountType="agency"
        backgroundColor="#333"
        clients={clients}
        email="chrisw@campaignmonitor.com"
        name="Chris"
        siteName="Chris Wright design"
    />
));

storiesOf('CmHeader', module).add('agency admin', () => (
    <CmHeader
        accountType="agency"
        backgroundColor="#6b99dc"
        clients={clients}
        email="ryany@campaignmonitor.com"
        isAgencyAdmin={true}
        name="Ryan"
        siteName="Ryan Yu ✌️"
    />
));
