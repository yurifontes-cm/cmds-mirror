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
        expect(wrapper.find('.cmds-activity-gauge__heading').text()).toEqual('Metrics for: Heading text');
    });
    it('should render percentage', () => {
        const wrapper = mount(
            <ActivityGauge
                heading="Heading text"
                valuePercentage={50}
            />
        );
        expect(wrapper.find('.cmds-activity-gauge__info-value').text()).toEqual('50%');
    });
    it('should render status badge', () => {
        const wrapper = mount(
            <ActivityGauge
                comparisonPercentage={40}
                comparisonValue={160009}
                periodOfTime="30 days"
                heading="New subscribers"
                id="new-subscribers"
                statusBadgeResult="reduction"
                statusBadgeStatus="positive"
                statusBadgeValue={4.99}
                value={156608}
                valuePercentage={50}
            />
        );
        expect(wrapper.find('.cmds-status-badge').text()).toEqual('positive change–5.0%');
    });
    it('should render condensed additional info heading and value', () => {
        const wrapper = mount(
            <ActivityGauge
                comparisonPercentage={40}
                comparisonValue={160009}
                periodOfTime="30 days"
                heading="New subscribers"
                id="new-subscribers"
                statusBadgeResult="reduction"
                statusBadgeStatus="positive"
                statusBadgeValue={4.99}
                value={156608}
                valuePercentage={50}
            />
        );
        expect(wrapper.find('.cmds-activity-gauge__additional-info-condensed .cmds-activity-gauge__additional-info-label').text()).toEqual('Prior 30 days');
        expect(wrapper.find('.cmds-activity-gauge__additional-info-condensed .cmds-activity-gauge__additional-info-value').text()).toEqual('160,009');
    });
});
