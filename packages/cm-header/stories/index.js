import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {CmHeader} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('CmHeader', module).add('default', () => <CmHeader email="chrisw@campaignmonitor.com" />);

storiesOf('CmHeader', module).add('agency', () => (<CmHeader accountType="agency"
    email="chrisw@campaignmonitor.com"
                                                   />));

storiesOf('CmHeader', module).add('agency light', () => (
    <CmHeader accountType="agency"
        backgorundColor="#fff"
        email="chrisw@campaignmonitor.com"
    />
));

storiesOf('CmHeader', module).add('agency dark', () => (
    <CmHeader accountType="agency"
        backgorundColor="#111"
        email="chrisw@campaignmonitor.com"
    />
));
