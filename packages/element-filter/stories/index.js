import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {ElementFilter} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

const Item = ({children}) => <li>{children}</li>;

storiesOf('ElementFilter', module).add('default', () => (
    <ElementFilter>
        <Item enabled={true}>Yep</Item>
        <Item enabled={false}>Nope</Item>
        <Item enabled={true}>Hokay</Item>
    </ElementFilter>
));

storiesOf('ElementFilter', module).add('filter prop not set', () => (
    <ElementFilter>
        <Item>Yep</Item>
        <Item enabled={false}>Nope</Item>
        <Item enabled={true}>Hokay</Item>
    </ElementFilter>
));
