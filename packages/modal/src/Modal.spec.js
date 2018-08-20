import {mount, shallow} from 'enzyme';
import React from 'react';
import {Modal} from './Modal';

const className = '.cmds-modal';

describe('Modal', () => {
    it('opens modal when button is clicked', () => {
        const wrapper = shallow(<Modal>Button</Modal>);

        expect(wrapper.prop('className')).toMatchSnapshot();
    });

    it('opens modal with footer text', () => {
        const wrapper = shallow(<Modal footerText="testing footer text">Button</Modal>);

        expect(wrapper.prop('className')).toMatchSnapshot();
    });

    it('opens modal without button', () => {
        const wrapper = shallow(<Modal closeButton={false}>Button</Modal>);

        expect(wrapper.prop('className')).toMatchSnapshot();
    });

    it('opens modal with absolute pos for overlay', () => {
        const wrapper = shallow(<Modal customOverlayPos="absolute">Button</Modal>);

        expect(wrapper.prop('className')).toMatchSnapshot();
    });
});
