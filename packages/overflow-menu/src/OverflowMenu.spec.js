import {mount} from 'enzyme';
import React from 'react';
import {OverflowMenu, Item} from './';

describe('OverflowMenu', () => {
    it('should match snapshot style', () => {
        const wrapper = mount(
            <OverflowMenu isActive={true}>
                <Item>Duplicate</Item>
                <Item isDisabled={true}>Move</Item>
                <Item isHidden={true}>Hide me</Item>
                <Item>Delete</Item>
            </OverflowMenu>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should made the component uncontrolled and show box if isActive is set', () => {
        const wrapper = mount(
            <OverflowMenu isActive={true}>
                <Item>Duplicate</Item>
                <Item isDisabled={true}>Move</Item>
                <Item isHidden={true}>Hide me</Item>
                <Item>Delete</Item>
            </OverflowMenu>
        );

        expect(wrapper.render().find('.cmds-overflow-menu__box').length).toEqual(1);
    });

    it('should hide by default if is controlled mode (isActive is not set)', () => {
        const wrapper = mount(
            <OverflowMenu>
                <Item>Duplicate</Item>
                <Item isDisabled={true}>Move</Item>
                <Item isHidden={true}>Hide me</Item>
                <Item>Delete</Item>
            </OverflowMenu>
        );

        expect(wrapper.render().find('.cmds-overflow-menu__box').length).toEqual(0);
    });

    it('should toggle the menu on/off when clicking trigger', () => {
        const wrapper = mount(
            <div>
                <OverflowMenu trigger={<div id="trigger">...</div>}>
                    <Item>Do Stuff</Item>
                </OverflowMenu>
            </div>
        );

        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);

        // Menu opened
        wrapper.find('[id="trigger"]').simulate('click');
        expect(wrapper.render().find('[role="menuitem"]').length).toEqual(1);

        // Menu closed when clicking trigger
        wrapper.find('[id="trigger"]').simulate('click');
        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);
    });

    it('should toggle the menu on/off when clicking one of the menu item', () => {
        const wrapper = mount(
            <div>
                <OverflowMenu trigger={<div id="trigger">...</div>}>
                    <Item>Do Stuff</Item>
                </OverflowMenu>
            </div>
        );

        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);

        // Menu triggered
        wrapper.find('[id="trigger"]').simulate('click');
        expect(wrapper.render().find('[role="menuitem"]').length).toEqual(1);

        // Clicking the menu
        wrapper.find('[role="menuitem"]').simulate('click');
        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);
    });

    it('should trigger onChange when clicking on the menu item', () => {
        const wrapper = mount(
            <div>
                <OverflowMenu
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
                </OverflowMenu>
            </div>
        );

        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);

        // Menu triggered
        wrapper.find('[id="trigger"]').simulate('click');
        expect(wrapper.render().find('[role="menuitem"]').length).toEqual(1);

        // Clicking the menu
        wrapper.find('[role="menuitem"]').simulate('click');
    });

    it('should register event listener when triger triggered for click outside', () => {
        const wrapper = mount(
            <div>
                <div id="outside" />
                <OverflowMenu trigger={<div id="trigger">...</div>}>
                    <Item>Do Stuff</Item>
                </OverflowMenu>
            </div>
        );

        // Assuming its click outside
        const mockAddEventListener = jest.fn();

        document.addEventListener = mockAddEventListener;
        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(0);

        // Menu triggered
        wrapper.find('[id="trigger"]').simulate('click');
        expect(wrapper.render().find('[role="menuitem"]').length).toEqual(1);

        // Clicking the menu
        wrapper.find('[id="outside"]').simulate('click');
        expect(mockAddEventListener.mock.calls.length).toBe(1);
    });

    it('should collapse menu if tab is pressed', () => {
        const wrapper = mount(
            <div>
                <OverflowMenu id="menu-1"
                    trigger={<div id="trigger">...</div>}>
                    <Item>Do Stuff 1</Item>
                    <Item>Do Stuff 2</Item>
                </OverflowMenu>
            </div>
        );

        wrapper.find('[id="trigger"]').simulate('click');

        expect(wrapper.render().find('.cmds-overflow-menu__box').length).toBe(1);
        wrapper.find('[id="trigger"]').simulate('keyDown', {key: 'Tab'});
        expect(wrapper.render().find('.cmds-overflow-menu__box').length).toBe(0);
    });

    it('should collapse menu if escape is pressed', () => {
        const wrapper = mount(
            <div>
                <OverflowMenu id="menu-1"
                    trigger={<div id="trigger">...</div>}>
                    <Item>Do Stuff 1</Item>
                    <Item>Do Stuff 2</Item>
                </OverflowMenu>
            </div>
        );

        wrapper.find('[id="trigger"]').simulate('click');

        expect(wrapper.render().find('.cmds-overflow-menu__box').length).toBe(1);
        wrapper.find('[id="trigger"]').simulate('keyDown', {key: 'Escape'});
        expect(wrapper.render().find('.cmds-overflow-menu__box').length).toBe(0);
    });

    it('should hightlight first menu item when first opened', () => {
        const wrapper = mount(
            <div>
                <OverflowMenu id="menu-1"
                    trigger={<div id="trigger">...</div>}>
                    <Item>Do Stuff 1</Item>
                    <Item>Do Stuff 2</Item>
                </OverflowMenu>
            </div>
        );

        wrapper.find('[id="trigger"]').simulate('click');

        expect(wrapper.render().find('.cmds-overflow-menu__box').length).toBe(1);
        expect(
            wrapper
                .render()
                .find('li.cmds-overflow-menu__item--highlighted')
                .html()
        ).toBe('<a role="menuitem">Do Stuff 1</a>');
    });

    it('should hightlight second menu arrow down is pressed', () => {
        const wrapper = mount(
            <div>
                <OverflowMenu id="menu-1"
                    trigger={<div id="trigger">...</div>}>
                    <Item>Do Stuff 1</Item>
                    <Item>Do Stuff 2</Item>
                </OverflowMenu>
            </div>
        );

        wrapper.find('[id="trigger"]').simulate('click');

        expect(wrapper.render().find('.cmds-overflow-menu__box').length).toBe(1);
        wrapper.find('[id="trigger"]').simulate('keyDown', {
            key: 'ArrowDown',
        });
        expect(
            wrapper
                .render()
                .find('li.cmds-overflow-menu__item--highlighted')
                .html()
        ).toBe('<a role="menuitem">Do Stuff 2</a>');
    });

    it('should wrap around menu if index goes over the menu length (when keying up and down)', () => {
        const wrapper = mount(
            <div>
                <OverflowMenu id="menu-1"
                    trigger={<div id="trigger">...</div>}>
                    <Item>Do Stuff 1</Item>
                    <Item>Do Stuff 2</Item>
                </OverflowMenu>
            </div>
        );

        wrapper.find('[id="trigger"]').simulate('click');

        expect(wrapper.render().find('.cmds-overflow-menu__box').length).toBe(1);

        // Down once
        wrapper.find('[id="trigger"]').simulate('keyDown', {
            key: 'ArrowDown',
        });
        expect(
            wrapper
                .render()
                .find('li.cmds-overflow-menu__item--highlighted')
                .html()
        ).toBe('<a role="menuitem">Do Stuff 2</a>');

        // Down another should wrap to the first item now
        wrapper.find('[id="trigger"]').simulate('keyDown', {
            key: 'ArrowDown',
        });
        expect(
            wrapper
                .render()
                .find('li.cmds-overflow-menu__item--highlighted')
                .html()
        ).toBe('<a role="menuitem">Do Stuff 1</a>');

        // Up should wrap to the second (last) item
        wrapper.find('[id="trigger"]').simulate('keyDown', {
            key: 'ArrowUp',
        });
        expect(
            wrapper
                .render()
                .find('li.cmds-overflow-menu__item--highlighted')
                .html()
        ).toBe('<a role="menuitem">Do Stuff 2</a>');
    });
});
