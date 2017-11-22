import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
// import {linkTo} from '@storybook/addon-links';

import {
    Table,
    Th,
    Td
} from '../src/index.js';

storiesOf('Table', module)
    .add('with text', () => (
        <Table onClick={action('clicked')}>
            <thead>
                <Th>no</Th>
            </thead>
            <tbody>
                <tr>
                    <Td>hhh</Td>
                    <Td>hhh</Td>
                </tr>
            </tbody>
        </Table>
    ));
