import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import userEvent from '@testing-library/user-event';

import {CollapsedMenu} from './CollapsedMenu';

const NAV_LINKS = [
    {id: 'overview', link: '/overview/7A9C2FC7378FE3A5', qaHook: 'overview', name: 'Overview'},
    {id: 'campaigns', link: '/campaigns/7A9C2FC7378FE3A5', name: 'Campaigns'},
    {id: 'automation', link: '/automation/7A9C2FC7378FE3A5', name: 'Automation'},
    {id: 'transactional', link: '/triggered/campaigns/7A9C2FC7378FE3A5', name: 'Transactional'},
    {
        id: 'subscribers',
        link: '/audience/7A9C2FC7378FE3A5',
        name: 'Lists & subscribers',
        qaHook: 'lists-and-subscriber',
        qaOverride: 'lists-and-subscriber',
    },
    {id: 'insights', link: '/insights/7A9C2FC7378FE3A5/', name: 'Insights'},
    {id: 'integrations', link: '/integrations/', name: 'Integrations'},
    {id: 'commerce', link: '/cmcommerce/login/7A9C2FC7378FE3A5', name: 'Commerce'},
];

describe('CollapsedMenu', () => {
    it('should render menu only when trigger is clicked', () => {
        const {container} = render(
            <div style={{width: '1000px'}}>
                <CollapsedMenu links={NAV_LINKS} />
            </div>
        );

        const menuTrigger = container.querySelector('.cmds-collapsed-menu__trigger');

        expect(menuTrigger).toBeInTheDocument();
        expect(container.querySelector('.cmds-collapsed-menu-list')).not.toBeInTheDocument();

        fireEvent.click(menuTrigger);
        const menuList = container.querySelector('.cmds-collapsed-menu-list');

        expect(menuList).toBeInTheDocument();
    });

    it('should render menu items', () => {
        const {container} = render(
            <div style={{width: '1000px'}}>
                <CollapsedMenu links={NAV_LINKS} />
            </div>
        );

        const menuTrigger = container.querySelector('.cmds-collapsed-menu__trigger');

        expect(menuTrigger).toBeInTheDocument();
        expect(container.querySelector('.cmds-collapsed-menu-list')).not.toBeInTheDocument();

        fireEvent.click(menuTrigger);

        expect(container.querySelectorAll('.cmds-collapsed-menu-list__item').length).toEqual(8);
    });

    it('should close menu only if close button is clicked', () => {
        const {container} = render(
            <div style={{width: '1000px'}}>
                <CollapsedMenu links={NAV_LINKS} />
            </div>
        );

        const menuTrigger = container.querySelector('.cmds-collapsed-menu__trigger');
        const menuList = container.querySelector('.cmds-collapsed-menu-list');

        expect(menuTrigger).toBeInTheDocument();

        fireEvent.click(menuTrigger);

        const menuCloseButton = container.querySelector('.cmds-collapsed-menu-list__close-button');

        fireEvent.click(menuCloseButton);

        expect(menuList).not.toBeInTheDocument();
    });

});