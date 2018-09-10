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

    it('opens modal with absolute pos for overlay', () => {
        const wrapper = shallow(<Modal position="absolute">Button</Modal>);

        expect(wrapper.prop('className')).toMatchSnapshot();
    });
});
