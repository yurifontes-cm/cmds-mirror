import {mount, shallow} from 'enzyme';
import React from 'react';
import { ActivityGauge } from './ActivityGauge';

describe('ActivityGauge', () => {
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
