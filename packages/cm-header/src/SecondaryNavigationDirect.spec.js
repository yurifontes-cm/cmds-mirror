import React from 'react';
import {SecondaryNavigationDirect} from './SecondaryNavigationDirect';
import {mount} from 'enzyme';

describe('SecondaryNavigationDirect', () => {
    it('should render correctly', () => {
        const testComponent = mount(
            <SecondaryNavigationDirect
                accountType="Direct"
                billingPlanId="123"
                billingPlanSelected={true}
                email="blackhole@myemail.com"
                name="bob"
            />
        );

        expect(testComponent).toMatchSnapshot();
    });
});
