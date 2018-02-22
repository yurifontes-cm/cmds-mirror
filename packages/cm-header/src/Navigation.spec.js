import React from 'react';
import {Navigation} from './Navigation';
import {mount} from 'enzyme';

describe('Navigation', () => {
    it('should render direct correctly', () => {
        const testComponent = mount(
            <Navigation
                name="Chris"
                clientId="123"
                accountType="direct"
                permissions={{
                    overview: true,
                    campaigns: true,
                    automation: true,
                    transactional: true,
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
            <Navigation
                name="Chris"
                clientId="123"
                accountType="direct"
                permissions={{
                    overview: false,
                    campaigns: true,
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
