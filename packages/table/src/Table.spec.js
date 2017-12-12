import expect from 'expect';
import {mount, shallow} from 'enzyme';
import React from 'react';
import {Table} from './Table';
import {Td} from './Td';
import {Th} from './Th';

describe('Table', () => {
    it('should render', () => {
        const wrapper = mount(
            <Table>
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <Td>Table data cell</Td>
                        <Td>Table data cell</Td>
                        <Td>Table data cell</Td>
                    </tr>
                    <tr>
                        <Td>Table data cell</Td>
                        <Td>Table data cell</Td>
                        <Td>Table data cell</Td>
                    </tr>
                    <tr>
                        <Td>Table data cell</Td>
                        <Td>Table data cell</Td>
                        <Td>Table data cell</Td>
                    </tr>
                </tbody>
            </Table>
        );

        expect(wrapper).toMatchSnapshot();

    });
});
