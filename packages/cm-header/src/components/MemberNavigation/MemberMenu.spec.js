import React from 'react';
import {HeaderUserDataProvider} from '../../HeaderUserDataContext';
import {MemberMenu} from './MemberMenu';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

describe('SecondaryMenu', () => {
    it('should render correctly for direct', () => {
        const {container} = render(
            <HeaderUserDataProvider
                headerUserData={{
                    accountType: 'Direct',
                    clientId: '123',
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
                <MemberMenu links={[]} />
            </HeaderUserDataProvider>
        );

        expect(container).toMatchSnapshot();
    });

    it('should render correctly for agency', () => {
        const {container} = render(
            <HeaderUserDataProvider
                headerUserData={{
                    accountType: 'Agency',
                    clientId: '123',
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
                <MemberMenu links={[]} />
            </HeaderUserDataProvider>
        );

        expect(container).toMatchSnapshot();
    });
});
