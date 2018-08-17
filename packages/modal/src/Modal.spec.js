import {mount, shallow} from 'enzyme';
import React from 'react';
import {Modal} from './Modal';

const className = '.cmds-modal';

describe('Modal', () => {
    it('renders correctly', () => {
        const wrapper = shallow(<Modal>Button</Modal>);

        expect(wrapper).toMatchSnapshot();
    });
});
