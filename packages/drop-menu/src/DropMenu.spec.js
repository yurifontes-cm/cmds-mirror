import {mount} from 'enzyme';
import React from 'react';
import {DropMenu, Item} from './';

describe('DropMenu', () => {
    it('should match snapshot style', () => {
        const wrapper = mount(
            <DropMenu isActive={true}>
                <Item>Duplicate</Item>
                <Item isDisabled={true}>Move</Item>
                <Item isHidden={true}>Hide me</Item>
                <Item>Delete</Item>
            </DropMenu>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should made the component uncontrolled and show box if isActive is set', () => {
        const wrapper = mount(
            <DropMenu isActive={true}>
                <Item>Duplicate</Item>
                <Item isDisabled={true}>Move</Item>
                <Item isHidden={true}>Hide me</Item>
                <Item>Delete</Item>
            </DropMenu>
        );

        expect(wrapper.render().find('.cmds-drop-menu__inner').length).toEqual(1);
    });

    it('should hide by default if is controlled mode (isActive is not set)', () => {
        const wrapper = mount(
            <DropMenu>
                <Item>Duplicate</Item>
                <Item isDisabled={true}>Move</Item>
                <Item isHidden={true}>Hide me</Item>
                <Item>Delete</Item>
            </DropMenu>
        );

        expect(wrapper.render().find('.cmds-drop-menu__inner').length).toEqual(1);
    });

    it('should hide hidden items', () => {
        const wrapper = mount(
            <DropMenu isActive={true}>
                <Item isHidden={true}>bla</Item>
            </DropMenu>
        );

        expect(wrapper.render().find('.cmds-drop-menu__item--hidden').length).toEqual(1);
    });

    it('should disable disabled items', () => {
        const wrapper = mount(
            <DropMenu isActive={true}>
                <Item isDisabled={true}>bla</Item>
            </DropMenu>
        );

        expect(wrapper.render().find('.cmds-drop-menu__item--disabled').length).toEqual(1);
    });

    it('should toggle the menu on/off when clicking trigger', () => {
        const wrapper = mount(
            <div>
                <DropMenu trigger={<div id="trigger">...</div>}>
                    <Item>Do Stuff</Item>
                </DropMenu>
            </div>
        );

        expect(wrapper.render().find('.cmds-drop-menu__item').length).toEqual(0);

        // Menu opened
        wrapper.find('[id="trigger"]').simulate('click');
        expect(wrapper.render().find('.cmds-drop-menu__item').length).toEqual(1);

        // Menu closed when clicking trigger
        wrapper.find('[id="trigger"]').simulate('click');
        expect(wrapper.render().find('.cmds-drop-menu__item').length).toEqual(0);
    });

    it('should toggle the menu on/off when clicking one of the menu item', () => {
        const wrapper = mount(
            <div>
                <DropMenu trigger={<div id="trigger">...</div>}>
                    <Item>Do Stuff</Item>
                </DropMenu>
            </div>
        );

        expect(wrapper.render().find('.cmds-drop-menu__item').length).toEqual(0);

        // Menu triggered
        wrapper.find('[id="trigger"]').simulate('click');
        expect(wrapper.render().find('.cmds-drop-menu__item').length).toEqual(1);

        // Clicking the menu
        wrapper.find('.cmds-drop-menu__item').simulate('click');
        expect(wrapper.render().find('.cmds-drop-menu__item').length).toEqual(0);
    });

    it('should trigger onChange when clicking on the menu item', () => {
        const wrapper = mount(
            <div>
                <DropMenu
                    trigger={
                        <div
                            id="trigger"
                            onChange={t => {
                                expect(t).toEqual('Do Stuff');
                            }}
                        >
                            ...
                        </div>
                    }
                >
                    <Item>Do Stuff</Item>
                </DropMenu>
            </div>
        );

        expect(wrapper.render().find('.cmds-drop-menu__item').length).toEqual(0);

        // Menu triggered
        wrapper.find('[id="trigger"]').simulate('click');
        expect(wrapper.render().find('.cmds-drop-menu__item').length).toEqual(1);

        // Clicking the menu
        wrapper.find('.cmds-drop-menu__item').simulate('click');
    });

    it('should register event listener to detect click outside on trigger', () => {
        const wrapper = mount(
            <div>
                <div id="outside" />
                <DropMenu trigger={<div id="trigger">...</div>}>
                    <Item>Do Stuff</Item>
                </DropMenu>
            </div>
        );

        // Assuming its click outside
        const mockAddEventListener = jest.fn();

        document.addEventListener = mockAddEventListener;
        expect(wrapper.render().find('.cmds-drop-menu__item').length).toEqual(0);

        // Menu triggered
        wrapper.find('[id="trigger"]').simulate('click');
        expect(wrapper.render().find('.cmds-drop-menu__item').length).toEqual(1);

        // Clicking the menu
        wrapper.find('[id="outside"]').simulate('click');
        expect(mockAddEventListener.mock.calls.length).toBe(1);
    });
});
