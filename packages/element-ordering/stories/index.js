import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {ElementOrdering} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

const Item = ({children}) => <li>{children}</li>;

storiesOf('ElementOrdering', module).add('default', () => (
    <ElementOrdering Tag="ul">
        <Item order={3}>Third</Item>
        <Item order={1}>First</Item>
        <Item order={2}>Second</Item>
    </ElementOrdering>
));

storiesOf('ElementOrdering', module).add('descending', () => (
    <ElementOrdering Tag="ul"
        ascending={false}
    >
        <Item order={3}>Third</Item>
        <Item order={1}>First</Item>
        <Item order={2}>Second</Item>
    </ElementOrdering>
));

storiesOf('ElementOrdering', module).add('orderBy', () => (
    <ElementOrdering Tag="ul"
        orderBy="wins"
    >
        <Item wins={3}>Third</Item>
        <Item wins={1}>First</Item>
        <Item wins={2}>Second</Item>
    </ElementOrdering>
));
