import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {OverflowMenu, OverflowMenuItem} from './';

describe('OverflowMenu', () => {
    it('should render with the correct qa hook', () => {
        const {container} = render(
            <OverflowMenu id="testymctest">
                <OverflowMenuItem id="single-item">Do Stuff</OverflowMenuItem>
            </OverflowMenu>
        );

        expect(container.querySelector('.qa-overflow-menu')).toBeTruthy();

        expect(container.querySelector('.qa-overflow-menu-testymctest')).toBeTruthy();
    });

    it('should render a qa hook on the child item with its id', () => {
        const {container} = render(
            <OverflowMenu isActive={true} id="testymctest">
                <OverflowMenuItem id="single-item">Do Stuff</OverflowMenuItem>
            </OverflowMenu>
        );

        expect(container.querySelector('.qa-overflow-menu-testymctest-item-single-item')).toBeTruthy();
    });

    it('should output correct custom minWidth', () => {
        const {container} = render(
            <OverflowMenu isActive={true} id="width" minWidth="20vw">
                <OverflowMenuItem id="single-item">Do Stuff</OverflowMenuItem>
            </OverflowMenu>
        );

        expect(container.querySelector('.cmds-overflow-menu__box')).toHaveStyle(`min-width: 20vw`);
    });

    it('should output automatic minWidth', () => {
        const {container} = render(
            <OverflowMenu isActive={true} id="width" minWidth="auto">
                <OverflowMenuItem id="single-item">Do Stuff</OverflowMenuItem>
            </OverflowMenu>
        );

        expect(container.querySelector('.cmds-overflow-menu__box')).toHaveStyle(`min-width: auto`);
    });


    it('should toggle the menu on/off when clicking trigger and render js classes as expected', () => {
        const {container} = render(
            <OverflowMenu id="hamburger">
                <OverflowMenuItem>Do Stuff</OverflowMenuItem>
            </OverflowMenu>
        );

        expect(container.querySelector('.js-overflow-menu-trigger')).toBeTruthy();
        expect(container.querySelector('.cmds-overflow-menu__item')).toBeFalsy();

        // Menu opened
        fireEvent.click(container.querySelector('.cmds-overflow-menu__trigger .cmds-button__inner'));
        expect(container.querySelector('.js-overflow-menu-item')).toBeTruthy();
        expect(container.querySelector('.cmds-overflow-menu__item')).toBeTruthy();

        // Menu closed when clicking trigger
        fireEvent.click(container.querySelector('.cmds-overflow-menu__trigger .cmds-button__inner'));
        expect(container.querySelector('.cmds-overflow-menu__item')).toBeFalsy();
        expect(container.querySelector('.js-overflow-menu-item')).toBeFalsy();
    });

    it('should fire the open/close callbacks', () => {

        const mockOpenCallback = jest.fn();
        const mockCloseCallback = jest.fn();

        const {container} = render(
            <div>
                <OverflowMenu onClose={mockCloseCallback} onOpen={mockOpenCallback} id="hamburger">
                    <OverflowMenuItem>Do Stuff</OverflowMenuItem>
                </OverflowMenu>
            </div>
        );

        // Menu opened
        fireEvent.click(container.querySelector('.cmds-overflow-menu__trigger .cmds-button__inner'));

        expect(mockOpenCallback).toHaveBeenCalled();
        // Menu closed when clicking trigger
        fireEvent.click(container.querySelector('.cmds-overflow-menu__trigger .cmds-button__inner'));

        expect(mockCloseCallback).toHaveBeenCalled();

    });

    it('should toggle the menu on/off when clicking one of the menu items', () => {
        const {container} = render(
            <div>
                <OverflowMenu id="menu">
                    <OverflowMenuItem>Do Stuff</OverflowMenuItem>
                </OverflowMenu>
            </div>
        );

        expect(container.querySelector('.cmds-overflow-menu__item')).toBeFalsy();

        // Menu triggered
        fireEvent.click(container.querySelector('.cmds-overflow-menu__trigger .cmds-button__inner'));
        expect(container.querySelector('.cmds-overflow-menu__item')).toBeTruthy();

        // Clicking the menu
        fireEvent.click(container.querySelector('.cmds-overflow-menu__item-inner'));
        expect(container.querySelector('.cmds-overflow-menu__item')).toBeFalsy();
    });

    it('should render item as anchor if onClick is provided', () => {
        const {container} = render(
            <div>
                <OverflowMenu id="onclick">
                    <OverflowMenuItem href="https://cmds.campmon.com/">Do Stuff</OverflowMenuItem>
                </OverflowMenu>
            </div>
        );

        expect(container.querySelector('.cmds-overflow-menu__item')).toBeFalsy();

        // Menu triggered
        fireEvent.click(container.querySelector('.cmds-overflow-menu__trigger .cmds-button__inner'));
        expect(container.querySelector('a.cmds-overflow-menu__item-inner')).toBeTruthy();
    });

    it('should render item as button if onClick is provided', () => {
        const {container} = render(
            <div>
                <OverflowMenu id="renderbutton">
                    <OverflowMenuItem
                        onClick={() => {
                            console.log('hello');
                        }}>
                        Do Stuff
                    </OverflowMenuItem>
                </OverflowMenu>
            </div>
        );

        expect(container.querySelector('.cmds-overflow-menu__item')).toBeFalsy();

        // Menu triggered
        fireEvent.click(container.querySelector('.cmds-overflow-menu__trigger .cmds-button__inner'));
        expect(container.querySelector('button.cmds-overflow-menu__item-inner')).toBeTruthy();
    });

    it('should register event listener when trigger triggered for click outside', () => {
        const {container} = render(
            <div>
                <div id="outside" />
                <OverflowMenu id="triggered">
                    <OverflowMenuItem>Do Stuff</OverflowMenuItem>
                </OverflowMenu>
            </div>
        );

        // Assuming its click outside
        const mockAddEventListener = jest.fn();

        document.addEventListener = mockAddEventListener;
        expect(container.querySelector('.cmds-overflow-menu__item')).toBeFalsy();

        // Menu triggered
        fireEvent.click(container.querySelector('.cmds-overflow-menu__trigger .cmds-button__inner'));
        expect(container.querySelector('.cmds-overflow-menu__item')).toBeTruthy();

        // Clicking the menu
        fireEvent.click(container.querySelector('[id="outside"]'));
        expect(mockAddEventListener.mock.calls.length).toBe(1);
    });

    it('should render disabled attribute', () => {
        const {container} = render(
            <OverflowMenu id="renderbutton">
                <OverflowMenuItem isDisabled={true}>Disabled Button</OverflowMenuItem>
            </OverflowMenu>
        );

        fireEvent.click(container.querySelector('.cmds-overflow-menu__trigger .cmds-button__inner'));
        expect(container.querySelector('button.cmds-overflow-menu__item-inner[disabled]')).toBeTruthy();
    });

    it('should render aria-disabled attribute', () => {
        const {container} = render(
            <OverflowMenu id="testymctest">
                <OverflowMenuItem href="https://campaignmonitor.com" isDisabled={true}>
                    Disabled Link
                </OverflowMenuItem>
            </OverflowMenu>
        );

        fireEvent.click(container.querySelector('.cmds-overflow-menu__trigger .cmds-button__inner'));
        expect(container.querySelector('a.cmds-overflow-menu__item-inner').getAttribute('aria-disabled')).toBeTruthy();
    });

    it('should show a destructive appearance for the overflow menu item', () => {
        const {container} = render(
            <OverflowMenu id="testymctest">
                <OverflowMenuItem href="https://campaignmonitor.com" isDestructiveAction={true}>
                    Delete
                </OverflowMenuItem>
            </OverflowMenu>
        );

        fireEvent.click(container.querySelector('.cmds-overflow-menu__trigger .cmds-button__inner'));
        expect(container.querySelector('a.cmds-overflow-menu__item-inner')).toBeTruthy();
        expect(container.querySelector('.is-destructive')).toBeTruthy();
    });
});
