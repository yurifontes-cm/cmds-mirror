import {mount, shallow} from 'enzyme';
import React from 'react';
import { ChartLegend } from './ChartLegend';

/**
 * TESTS
 * it should render with data provided
 * it should render with different shade values
 * it should use the display value to show the legend
 * it should hide the legend if isHidden is true
 * it should stack the items if isStacked is true
 * 
 */
describe('ChartLegend', () => {
    it('should render', () => {
        const wrapper = mount(
            <ChartLegend data={
                [
                    {
                        displayValue: 'Item 1',
                        id: 'a',
                        shade: '100'
                    },
                    {
                        displayValue: 'Item 2',
                        id: 'b',
                        shade: '300'
                    },
                    {
                        displayValue: 'Item 3',
                        id: 'c',
                        shade: '500'
                    },
                    {
                        displayValue: 'Item 4',
                        id: 'd',
                        shade: '700'
                    },
                    {
                        displayValue: 'Item 5',
                        id: 'e',
                        shade: '900'
                    }
                ]
            }></ChartLegend>
        );

        expect(wrapper).toMatchSnapshot();
    });
    it('should render stacked', () => {
        const wrapper = mount(
            <ChartLegend
                data={
                    [
                        {
                            displayValue: 'Item 1',
                            id: 'a',
                            shade: '100'
                        },
                        {
                            displayValue: 'Item 2',
                            id: 'b',
                            shade: '300'
                        },
                        {
                            displayValue: 'Item 3',
                            id: 'c',
                            shade: '500'
                        },
                        {
                            displayValue: 'Item 4',
                            id: 'd',
                            shade: '700'
                        },
                        {
                            displayValue: 'Item 5',
                            id: 'e',
                            shade: '900'
                        }
                    ]
                }
                isStacked={true}
            ></ChartLegend>
        );

        expect(wrapper).toMatchSnapshot();
    });
});
