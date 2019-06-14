import React from 'react';
import {SiteNavigation} from './SiteNavigation';
import {mount} from 'enzyme';

describe('Navigation', () => {
    it('should render direct correctly', () => {
        const testComponent = mount(
            <SiteNavigation
                accountType="Direct"
                clientId="123"
                name="Chris"
                permissions={{
                    overview: true,
                    campaigns: true,
                    automation: true,
                    transactional: true,
                    isAdmin: false,
                    subscribers: true,
                    insights: true,
                    integrations: true,
                }}
            />
        );

        expect(testComponent).toMatchSnapshot();
    });

    it('should render permissions correctly', () => {
        const testComponent = mount(
            <SiteNavigation
                accountType="Direct"
                clientId="123"
                name="Chris"
                permissions={{
                    overview: false,
                    campaigns: true,
                    isAdmin: false,
                    automation: true,
                    transactional: false,
                    subscribers: true,
                    insights: true,
                    integrations: true,
                }}
            />
        );

        expect(testComponent).toMatchSnapshot();
    });
});
