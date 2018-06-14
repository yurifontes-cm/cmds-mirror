import {mount, shallow} from 'enzyme';
import React from 'react';
import { Breadcrumbs } from './Breadcrumbs';

describe('Breadcrumbs', () => {
    it('should render', () => {
        const wrapper = mount(
            <Breadcrumbs data={
                [
                    {
                        displayValue: 'Hello world',
                        id: 'a',
                        url: 'https://cmds.campmon.com/'
                    },
                    {
                        displayValue: 'Good morning',
                        id: 'b',
                        url: 'https://cmds.campmon.com/'
                    },
                    {
                        displayValue: 'Buona notte',
                        id: 'c',
                        url: 'https://cmds.campmon.com/'
                    }
                ]
            }></Breadcrumbs>
        );

        expect(wrapper).toMatchSnapshot();
    });
});
