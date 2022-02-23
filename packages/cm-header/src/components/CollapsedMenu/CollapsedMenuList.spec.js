import React from 'react';
import {render, screen} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import userEvent from '@testing-library/user-event';

import {CollapsedMenuList} from './CollapsedMenuList';
import {ActivePageContextProvider} from '../../ActivePageContext';

const NAV_LINKS = [
    {id: 'overview', link: '/overview/7A9C2FC7378FE3A5', name: 'Overview'},
    {id: 'campaigns', link: '/campaigns/7A9C2FC7378FE3A5', name: 'Campaigns'},
    {id: 'automation', link: '/automation/7A9C2FC7378FE3A5', name: 'Automation'},
    {id: 'transactional', link: '/triggered/campaigns/7A9C2FC7378FE3A5', name: 'Transactional'},
    {
        id: 'subscribers',
        link: '/audience/7A9C2FC7378FE3A5',
        name: 'Lists & subscribers',
        qaOverride: 'lists-and-subscriber',
    },
    {id: 'insights', link: '/insights/7A9C2FC7378FE3A5/', name: 'Insights'},
    {id: 'integrations', link: '/integrations/', name: 'Integrations'},
    {id: 'commerce', link: '/cmcommerce/login/7A9C2FC7378FE3A5', name: 'Commerce'},
];

const SECONDARY_LINKS = [
    {id: 'hello', link: '/what', name: 'Hello'},
    {id: 'world', link: '/hello', name: 'World'},
];

describe('CollapsedMenuList', () => {
    it('should render correct active page if overview', () => {
        const {container} = render(
            <ActivePageContextProvider activePage="overview">
                <CollapsedMenuList links={NAV_LINKS} onClose={() => {}} />
            </ActivePageContextProvider>
        );

        expect(container.querySelector('.qa-collapsed-nav-main-link-Overview')).toHaveClass('is-active');
        expect(container.querySelector('.qa-collapsed-nav-main-link-Automation')).not.toHaveClass('is-active');
    });

    it('should render correct active page if automation', () => {
        const {container} = render(
            <ActivePageContextProvider activePage="automation">
                <CollapsedMenuList links={NAV_LINKS} onClose={() => {}} />
            </ActivePageContextProvider>
        );

        expect(container.querySelector('.qa-collapsed-nav-main-link-Automation')).toHaveClass('is-active');
        expect(container.querySelector('.qa-collapsed-nav-main-link-Overview')).not.toHaveClass('is-active');
    });

    it('should render as expected', () => {
        const {container} = render(
            <ActivePageContextProvider activePage="overview">
                <CollapsedMenuList links={NAV_LINKS} onClose={() => {}} />
            </ActivePageContextProvider>
        );

        expect(container).toMatchSnapshot();
    });

    it('should render as expected with secondary links', () => {
        const {container} = render(
            <ActivePageContextProvider activePage="overview">
                <CollapsedMenuList links={NAV_LINKS} secondaryLinks={SECONDARY_LINKS} onClose={() => {}} />
            </ActivePageContextProvider>
        );

        expect(container).toMatchSnapshot();
    });

    it('should render component with top slot if provided', () => {
        const {container} = render(
            <ActivePageContextProvider activePage="overview">
                <CollapsedMenuList links={NAV_LINKS} onClose={() => {}} topSlot={<div></div>} />
            </ActivePageContextProvider>
        );

        expect(container.querySelector('.cmds-collapsed-menu-list__top-slot')).toBeTruthy();
    });

    it('should render component with banner slot if provided', () => {
        const {container} = render(
            <ActivePageContextProvider activePage="overview">
                <CollapsedMenuList links={NAV_LINKS} onClose={() => {}} bannerSlot={<div></div>} />
            </ActivePageContextProvider>
        );

        expect(container.querySelector('.cmds-collapsed-menu-list__banner-slot')).toBeTruthy();
    });

    it('should render component with title slot if provided', () => {
        const {container} = render(
            <ActivePageContextProvider activePage="overview">
                <CollapsedMenuList links={NAV_LINKS} onClose={() => {}} title="Testing" />
            </ActivePageContextProvider>
        );

        expect(container.querySelector('.cmds-collapsed-menu-list__title')).toHaveTextContent('Testing');
    });
});
