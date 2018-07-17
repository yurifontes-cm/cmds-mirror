import {mount, shallow} from 'enzyme';
import React from 'react';
import {Progress} from './Progress';

describe('Progress', () => {
    it('should render `cmds-progress` class ', () => {
        const wrapper = shallow(<Progress />);

        expect(wrapper.prop('className')).toMatchSnapshot();
    });
});

describe('Progress', () => {
    it('should render `cmds-progress` class ', () => {
        const wrapper = shallow(<Progress appearance='line-top' />);

        expect(wrapper.prop('className')).toMatchSnapshot();
    });
});
