import React from 'react';
import {SecondaryNavigationDirect} from './SecondaryNavigationDirect';
import {mount} from 'enzyme';

describe('SecondaryNavigationDirect', () => {
    it('should render correctly', () => {
        const testComponent = mount(<SecondaryNavigationDirect
            accountType="direct"
            email="blackhole@myemail.com"
            name="bob"
            billingPlanSelected={true}
            billingPlanId="123"   
        />);

        expect(testComponent).toMatchSnapshot();
    });
});
