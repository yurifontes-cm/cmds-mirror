import React from 'react';
import {HeaderUserDataProvider} from '../../HeaderUserDataContext';
import {SiteNavigation} from './SiteNavigation';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

describe('Navigation', () => {
    it('should render direct correctly', () => {
        const {container} = render(
            <HeaderUserDataProvider
                headerUserData={{
                accountType: 'Direct',
                clientId:'123',
                name: 'Chris',
                permissions: {
                    overview: true,
                    campaigns: true,
                    automation: true,
                    transactional: true,
                    isAdmin: false,
                    subscribers: true,
                    insights: true,
                    integrations: true,
                },
            }}>
                <SiteNavigation />
            </HeaderUserDataProvider>
        );

        expect(container).toMatchSnapshot();
    });

    it('should render permissions correctly', () => {
        const {container} = render(
            <HeaderUserDataProvider
                headerUserData={{
                accountType: 'Direct',
                clientId:'123',
                name:'Chris',
                permissions:{
                    overview: false,
                    campaigns: true,
                    isAdmin: false,
                    automation: true,
                    transactional: false,
                    subscribers: true,
                    insights: true,
                    integrations: true,
                },
            }}>
                <SiteNavigation />
            </HeaderUserDataProvider>
        );

        expect(container).toMatchSnapshot();
    });
});
