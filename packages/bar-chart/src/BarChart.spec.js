import {mount, shallow} from 'enzyme';
import React from 'react';
import {BarChart} from './BarChart';

/**
 *  /**

        data: PropTypes.arrayOf(
            PropTypes.shape({
                id: PropTypes.string.isRequired,
                maxValue: PropTypes.number.isRequired,
                value: PropTypes.number.isRequired,
            })
        ).isRequired,

    TESTS

    // it should render with the data provided
    // it should show the value vs maxValue
    // it shouldn't render if the data structure is incorrect
    // if the maxvalue is less than the value, it should handle it
 */

describe('BarChart', () => {
    it('should render', () => {
        const wrapper = mount(
            <BarChart
                data={[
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
                ]}
            />
        );

        expect(wrapper).toMatchSnapshot();
    });
});
