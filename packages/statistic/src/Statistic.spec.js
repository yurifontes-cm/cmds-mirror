import {mount, shallow} from 'enzyme';
import React from 'react';
import { Statistic } from './Statistic';

describe('Statistic', () => {
    it('should render', () => {
        const wrapper = mount(
            <Statistic
                label="Type of statistic"
            />
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should render with value', () => {
        const wrapper = mount(
            <Statistic
                label="Emails sent"
                isValuePercentage={false}
            />
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should render with supplementary label', () => {
        const wrapper = mount(
            <Statistic
                label="Emails sent"
                isValuePercentage={true}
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
                label="Emails sent"
                labelDescription="The number of emails that were successfully sent"
                isValuePercentage={true}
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
                label="Emails sent"
                isValuePercentage={true}
                statusBadgeResult="reduction"
                statusBadgeStatus="positive"
                statusBadgeValue={4}
                value={21}
            />
        );
        expect(wrapper).toMatchSnapshot();
    })
});
