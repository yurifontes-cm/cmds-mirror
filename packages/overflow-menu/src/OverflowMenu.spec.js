import {mount, render} from 'enzyme';
import React from 'react';
import {OverflowMenu, OverflowMenuItem} from './';

describe('OverflowMenu', () => {


    it('should render with the correct qa hook', () => {
        const wrapper = mount(
            <OverflowMenu id="testymctest">
                <OverflowMenuItem id="single-item">Do Stuff</OverflowMenuItem>
            </OverflowMenu>
        );

        expect(wrapper.find('.qa-overflow-menu').length).toEqual(1);

        expect(wrapper.find('.qa-overflow-menu-testymctest').length).toEqual(1);

    });

    it('should render a qa hook on the child item with its id', () => {
        const wrapper = mount(
            <OverflowMenu isActive={true} id="testymctest">
                <OverflowMenuItem id="single-item">Do Stuff</OverflowMenuItem>
            </OverflowMenu>
        );

        expect(wrapper.find('.qa-overflow-menu-testymctest-item-single-item').length).toEqual(1);
    });


    it('should toggle the menu on/off when clicking trigger', () => {
        const wrapper = mount(
            <OverflowMenu id="hamburger">
                <OverflowMenuItem>Do Stuff</OverflowMenuItem>
            </OverflowMenu>
        );

        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);

        // Menu opened
        wrapper.find('.cmds-overflow-menu__trigger .cmds-button__inner').simulate('click');
        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(1);

        // Menu closed when clicking trigger
        wrapper.find('.cmds-overflow-menu__trigger .cmds-button__inner').simulate('click');
        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);
    });

    it('should toggle the menu on/off when clicking one of the menu items', () => {
        const wrapper = mount(
            <div>
                <OverflowMenu id="menu">
                    <OverflowMenuItem>Do Stuff</OverflowMenuItem>
                </OverflowMenu>
            </div>
        );

        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);

        // Menu triggered
        wrapper.find('.cmds-overflow-menu__trigger .cmds-button__inner').simulate('click');
        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(1);

        // Clicking the menu
        wrapper.find('.cmds-overflow-menu__item-inner').simulate('click');
        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);
    });

    it('should render item as anchor if onClick is provided', () => {
        const wrapper = mount(
            <div>
                <OverflowMenu id="onclick">
                    <OverflowMenuItem href="https://cmds.campmon.com/">Do Stuff</OverflowMenuItem>
                </OverflowMenu>
            </div>
        );

        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);

        // Menu triggered
        wrapper.find('.cmds-overflow-menu__trigger .cmds-button__inner').simulate('click');
        expect(wrapper.find('a.cmds-overflow-menu__item-inner').length).toEqual(1);
    });

    it('should render item as button if onClick is provided', () => {
        const wrapper = mount(
            <div>
                <OverflowMenu id="renderbutton">
                    <OverflowMenuItem onClick={() => {console.log('hello')}}>Do Stuff</OverflowMenuItem>
                </OverflowMenu>
            </div>
        );

        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);

        // Menu triggered
        wrapper.find('.cmds-overflow-menu__trigger .cmds-button__inner').simulate('click');
        expect(wrapper.find('button.cmds-overflow-menu__item-inner').length).toEqual(1);
    });

    it('should render item as button if both onClick and href provided', () => {
        const wrapper = mount(
            <div>
                <OverflowMenu id="href">
                    <OverflowMenuItem href="https://cmds.campmon.com/" onClick={() => {console.log('hello')}}>Do Stuff</OverflowMenuItem>
                </OverflowMenu>
            </div>
        );

        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);

        // Menu triggered
        wrapper.find('.cmds-overflow-menu__trigger .cmds-button__inner').simulate('click');
        expect(wrapper.find('button.cmds-overflow-menu__item-inner').length).toEqual(1);
    });

    it('should register event listener when triger triggered for click outside', () => {
        const wrapper = mount(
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
        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);

        // Menu triggered
        wrapper.find('.cmds-overflow-menu__trigger .cmds-button__inner').simulate('click');
        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(1);

        // Clicking the menu
        wrapper.find('[id="outside"]').simulate('click');
        expect(mockAddEventListener.mock.calls.length).toBe(1);
    });
});
