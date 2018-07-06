import {mount, shallow} from 'enzyme';
import React from 'react';
import {CmHeader} from './CmHeader';

describe('CMHeader', () => {
    const clients = [
        {
            id: '1',
            name: 'bob',
        },
        {
            id: '2',
            name: 'jimmy',
        },
    ];

    it('should render correctly', () => {
        const testComponent = mount(
            <CmHeader
                accountType="Direct"
                billingPlanId="123"
                billingPlanSelected={true}
                clientId="123"
                clients={clients}
                email="blackhole@myemail.com"
                name="Bobs building"
                permissions={{
                    overview: true,
                    automation: true,
                    insights: true,
                    integrations: true,
                    subscribers: true,
                    transactional: true,
                }}
            />
        );

        expect(testComponent).toMatchSnapshot();
    });
});
