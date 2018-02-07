import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {CmHeader} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('CmHeader', module).add('default', () => <CmHeader email="chrisw@campaignmonitor.com" />);

storiesOf('CmHeader', module).add('agency', () => (
    <CmHeader accountType="agency"
        email="chrisw@campaignmonitor.com"
        siteName="Chris Wright design"
    />
));

storiesOf('CmHeader', module).add('agency light', () => (
    <CmHeader accountType="agency"
        backgroundColor="#fff"
        email="chrisw@campaignmonitor.com"
        siteName="Chris Wright design"
    />
));

storiesOf('CmHeader', module).add('agency dark', () => (
    <CmHeader accountType="agency"
        backgroundColor="#333"
        email="chrisw@campaignmonitor.com"
        siteName="Chris Wright design"
    />
));
