import {mount, shallow} from 'enzyme';
import React from 'react';
import { ActivityGauge } from './ActivityGauge';

/**
 * static propTypes = {

        comparisonPercentage: PropTypes.number,
        comparisonValue: PropTypes.number,
        heading: PropTypes.string.isRequired,
        id: PropTypes.string,
        periodOfTime: PropTypes.string,
        statusBadgeResult: PropTypes.oneOf([
            'growth',
            'neutral',
            'reduction',
        ]),
        statusBadgeStatus: PropTypes.oneOf([
            'empty',
            'negative',
            'neutral',
            'positive',
        ]),
        statusBadgeValue: PropTypes.number,
        value: PropTypes.number,
        valuePercentage: PropTypes.number,
    };
 */
describe('ActivityGauge', () => {


    // TESTS to complete

    // it should round up the comparison Percentage to one decimal place

    // it should compare the valuePercentage to the comparisonPercentage

    // it should render the heading text

    // it should render the id

    // it should use the comparison time period

    // it should handle no comparison time period set

    // it should render the specific type of statusBadgeResult type
        // growth/reduction/neutral

    // it should render the status badge result type of change

    // it should render the status badge value

    // it should handle what happens when no valuePercentage is provided


    it('should render (default with heading)', () => {
        const wrapper = mount(
            <ActivityGauge
                heading="Heading text"
            />
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should render with props', () => {
        const wrapper = mount(
            <ActivityGauge
                comparisonPercentage={40}
                comparisonValue={160009}
                periodOfTime="30 days"
                heading="New subscribers"
                id="default"
                statusBadgeResult="reduction"
                statusBadgeStatus="positive"
                statusBadgeValue={4.99}
                value={156608}
                valuePercentage={50}
            />
        );
        expect(wrapper).toMatchSnapshot();
    })
});
