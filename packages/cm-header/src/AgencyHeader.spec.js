import React from 'react';
import {mount} from 'enzyme';
import {AgencyHeader} from './AgencyHeader';

describe('AgencyHeader', () => {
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
            <AgencyHeader
                backgroundColor="#fff"
                clientId="123"
                clients={clients}
                email="blackhole@myemail.com"
                name="Bob"
                siteName="Bobs buildings"
            />
        );

        expect(testComponent).toMatchSnapshot();
    });

    it('should render with a different background color', () => {
        const testComponent = mount(
            <AgencyHeader
                backgroundColor="#f0f"
                clientId="123"
                clients={clients}
                email="blackhole@myemail.com"
                name="Bob"
                siteName="Bobs buildings"
            />
        );

        expect(testComponent).toMatchSnapshot();
    });

    it('should render with a different background color', () => {
        const testComponent = mount(
            <AgencyHeader
                accountType="agency-admin"
                backgroundColor="#6b99dc"
                clients={clients}
                email="ryany@campaignmonitor.com"
                name="Ryan"
                siteName="Ryan Yu ✌️"
            />
        );

        expect(testComponent).toMatchSnapshot();
    });
});
