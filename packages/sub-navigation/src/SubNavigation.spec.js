import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {MemoryRouter as Router} from 'react-router-dom';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {SubNavigation, SubNavigationItem, SubNavigationGroup} from './index';

describe('SubNavigation', () => {
    it('should have responsive css when responsive', () => {
        const {container} = render(
            <Router>
                <SubNavigation responsive={true}>
                    <SubNavigationItem name="test" to="/test" linkType="internal" appearance="primary" />
                </SubNavigation>
            </Router>
        );
        expect(container.querySelector('.cmds-sub-navigation')).toHaveClass('cmds-sub-navigation--responsive');
    });

    it('should not have responsive css when not responsive', () => {
        const {container} = render(
            <Router>
                <SubNavigation>
                    <SubNavigationItem name="test" to="/test" linkType="internal" appearance="primary" />
                </SubNavigation>
            </Router>
        );
        expect(container.querySelector('.cmds-sub-navigation')).not.toHaveClass('cmds-sub-navigation--responsive');
    });

    it('should open and close menu on click ', () => {
        const {container} = render(
            <Router>
                <SubNavigation responsive={true}>
                    <SubNavigationItem name="test" to="/test" linkType="internal" appearance="primary" />
                </SubNavigation>
            </Router>
        );

        expect(container.querySelector('.cmds-sub-navigation')).not.toHaveClass('cmds-sub-navigation--is-open');

        const button = container.querySelector('#cmds-sub-navigation-menu-trigger');
        userEvent.click(button);

        expect(container.querySelector('.cmds-sub-navigation')).toHaveClass('cmds-sub-navigation--is-open');

        userEvent.click(button);
        expect(container.querySelector('.cmds-sub-navigation')).not.toHaveClass('cmds-sub-navigation--is-open');
    });
});

describe('SubNavigationGroup', () => {
    it('should render button when accordion', () => {
        const {container} = render(
            <Router>
                <SubNavigation>
                    <SubNavigationGroup name="Hello world" groupType="accordion">
                        <SubNavigationItem name="test" to="/test" linkType="internal" appearance="primary" />
                    </SubNavigationGroup>
                </SubNavigation>
            </Router>
        );
        expect(container.querySelector('.cmds-sub-navigation-group__title').tagName).toBe('BUTTON');
    });

    it('should render h3 when base', () => {
        const {container} = render(
            <Router>
                <SubNavigation>
                    <SubNavigationGroup name="Hello world" groupType="base">
                        <SubNavigationItem name="test" to="/test" linkType="internal" appearance="primary" />
                    </SubNavigationGroup>
                </SubNavigation>
            </Router>
        );
        expect(container.querySelector('.cmds-sub-navigation-group__title').tagName).toBe('H3');
    });

    it('should render children', () => {
        const {container} = render(
            <Router>
                <SubNavigation>
                    <SubNavigationGroup name="Hello world" groupType="base">
                        <SubNavigationItem name="test" to="/test" linkType="internal" appearance="primary" />
                    </SubNavigationGroup>
                </SubNavigation>
            </Router>
        );
        const list = container.querySelector('.cmds-sub-navigation-group__list');
        expect(list.childElementCount).toBe(1);
    });

    it('should open and close list on click for accordion', () => {
        const {container} = render(
            <Router>
                <SubNavigation>
                    <SubNavigationGroup name="Hello world" groupType="accordion">
                        <SubNavigationItem name="test" to="/test" linkType="internal" appearance="primary" />
                    </SubNavigationGroup>
                </SubNavigation>
            </Router>
        );

        expect(container.querySelector('.cmds-sub-navigation-group')).toHaveClass('cmds-sub-navigation-group--is-open');

        const button = container.querySelector('.cmds-sub-navigation-group__title');
        userEvent.click(button);
        expect(container.querySelector('.cmds-sub-navigation-group')).not.toHaveClass(
            'cmds-sub-navigation-group--is-open'
        );

        userEvent.click(button);
        expect(container.querySelector('.cmds-sub-navigation-group')).toHaveClass('cmds-sub-navigation-group--is-open');
    });
});

describe('SubNavigationItem', () => {
    it('should render stats when provided', () => {
        const {container} = render(
            <Router>
                <SubNavigation>
                    <SubNavigationItem
                        name="test"
                        to="/test"
                        linkType="internal"
                        appearance="primary"
                        statSlot={<p className="qa-stats">`100</p>}
                    />
                </SubNavigation>
            </Router>
        );
        expect(container.querySelector('.qa-stats')).toBeTruthy();
    });

    it('should render children in list when provided', () => {
        const {container} = render(
            <Router>
                <SubNavigation>
                    <SubNavigationItem name="test" to="/test" linkType="internal" appearance="primary">
                        <SubNavigationItem name="test" to="/test" linkType="internal" appearance="primary" />
                    </SubNavigationItem>
                </SubNavigation>
            </Router>
        );
        const list = container.querySelector('.cmds-sub-navigation-item__list');
        expect(list).toBeTruthy();
        expect(list.childElementCount).toBe(1);
    });

    it('should not render child list when there are no children', () => {
        const {container} = render(
            <Router>
                <SubNavigation>
                    <SubNavigationItem name="test" to="/test" linkType="internal" appearance="primary" />
                </SubNavigation>
            </Router>
        );

        expect(container.querySelector('.cmds-sub-navigation-item__list')).toBeFalsy();
    });
});
