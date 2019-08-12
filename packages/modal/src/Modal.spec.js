import {mount, shallow} from 'enzyme';
import React from 'react';
import {Modal} from './Modal';

const className = '.cmds-modal';

/**
 * TESTS
 * it should have extensible classes
 * it should accept the actions provided and render correctly
 * it should render its children
 * it should add footer text
 * it should turn on /off the close button
 * it should render the heading
 * it should set the height on the modal
 * it should fire the onOpen call back when mounted
 * it should set the position to absolute or fixed
 * it should take the width property and set the width
 */

describe('Modal', () => {
    it('renders correctly', () => {
        const wrapper = shallow(<Modal>Button</Modal>);

        expect(wrapper).toMatchSnapshot();
    });

    it('opens modal without button', () => {
        const wrapper = shallow(<Modal closeButton={false}>Button</Modal>);

        expect(wrapper.prop('className')).toMatchSnapshot();
    });

    it('opens modal with correct heading text', () => {
        const wrapper = mount(<Modal heading="Are you sure you want to skip?">Button</Modal>);

        expect(wrapper.find('.cmds-modal__heading').text()).toEqual('Are you sure you want to skip?');
    });

    it('opens modal with correct footer text if footer text is provided', () => {
        const wrapper = mount(<Modal footerText="Note: this is footer text.">Button</Modal>);

        expect(wrapper.find('.cmds-modal__footer-text').text()).toEqual('Note: this is footer text.');
    });

    it('opens modal with width set to pixels when width prop is used', () => {
        const wrapper = mount(<Modal width={651}>651 pixels!</Modal>);

        expect(wrapper.find('.cmds-modal__inner').props().style.width).toEqual('651px');
    });

    it('opens modal with `position: absolute` when position prop set to `absolute`', () => {
        const wrapper = mount(<Modal position="scrollable">Scroll!</Modal>);

        expect(wrapper.find('.cmds-modal__inner').props().style.position).toEqual('absolute');
    });

    it('opens modal with `position: absolute` when position prop set to `scrollable`', () => {
        const wrapper = mount(<Modal position="scrollable">Scroll!</Modal>);

        expect(wrapper.find('.cmds-modal__inner').props().style.position).toEqual('absolute');
    });

    it('opens modal with `position: fixed` when position is not set', () => {
        const wrapper = mount(<Modal>Fixed!</Modal>);

        expect(wrapper.find('.cmds-modal__inner').props().style.position).toEqual('fixed');
    });

    it('opens modal with `position: fixed` when position prop is set to `fixed`', () => {
        const wrapper = mount(<Modal position="fixed">Fixed!</Modal>);

        expect(wrapper.find('.cmds-modal__inner').props().style.position).toEqual('fixed');
    });

    it('opens modal with `overflow-y: auto` when scrollableContent prop is set to true', () => {
        const wrapper = mount(<Modal scrollableContent={true}>Scrollable content!</Modal>);

        expect(wrapper.find('.cmds-modal__content').props().style.overflowY).toEqual('auto');
    });

    it('opens modal with `overflow-y: initial` when scrollableContent prop is set to false', () => {
        const wrapper = mount(<Modal scrollableContent={false}>Not scrollable content!</Modal>);

        expect(wrapper.find('.cmds-modal__content').props().style.overflowY).toEqual('initial');
    });
});
