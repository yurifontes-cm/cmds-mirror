import {mount, shallow} from 'enzyme';
import React from 'react';
import { Statistic } from './Statistic';

/**
 * TESTS
 * it should show an empty state if isEmpty is true
 * it should accept a statistic as a percentage
 * it should show whole number if false
 * it should accept a label
 * it should accept a description of a label
 * it should accept the different types of status badge: growth, neutral, reduction
 * it should show the status badge result suggestion: 'empty', 'negative', 'neutral', 'positive'
 * it should round up the status badge value to one decimal place
 * it should render the supplementary label
 * it should render the supplementary value
 * it should render the value
 * it should render in its empty state if value isn't provided
 */
describe('Statistic', () => {
    it('should render', () => {
        const wrapper = mount(
            <Statistic
                id="type"
                label="Type of statistic"
            />
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should render with empty state if isEmpty is true', () => {
        const wrapper = mount(
            <Statistic
                id="empty-value"
                isEmpty={true}
            />
        );
        expect(wrapper.find('.cmds-statistic__value').text()).toEqual('No results at this time—');
    });
    it('should render with value', () => {
        const wrapper = mount(
            <Statistic
                id="value"
                isValuePercentage={false}
                label="Emails sent"
            />
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should render with supplementary label', () => {
        const wrapper = mount(
            <Statistic
                id="supp-label"
                isValuePercentage={true}
                label="Emails sent"
                supplementaryLabel="emails"
                supplementaryValue={489}
                value={22}
            />
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should render with label description', () => {
        const wrapper = mount(
            <Statistic
                id="label-desc"
                isValuePercentage={true}
                label="Emails sent"
                labelDescription="The number of emails that were successfully sent"
                supplementaryLabel="emails"
                supplementaryValue={489}
                value={22}
            />
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should render with Status badge', () => {
        const wrapper = mount(
            <Statistic
                id="status-badge"
                isValuePercentage={true}
                label="Emails sent"
                statusBadgeResult="reduction"
                statusBadgeStatus="positive"
                statusBadgeValue={4}
                value={21}
            />
        );
        expect(wrapper).toMatchSnapshot();
    })
});
