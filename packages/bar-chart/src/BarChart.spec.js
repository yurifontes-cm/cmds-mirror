import {mount, shallow} from 'enzyme';
import React from 'react';
import { BarChart } from './BarChart';

describe('BarChart', () => {
    it('should render', () => {
        const wrapper = mount(
            <BarChart data={
                [
                    {
                        id: 'a',
                        maxValue: 100,
                        value: 90,
                    },
                    {
                        id: 'b',
                        maxValue: 1000,
                        value: 800,
                    },
                    {
                        id: 'c',
                        maxValue: 100,
                        value: 5,
                    },
                    {
                        id: 'd',
                        maxValue: 100,
                        value: 23,
                    },
                ]
            }></BarChart>
        );

        expect(wrapper).toMatchSnapshot();
    });
});
