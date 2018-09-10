import {mount, shallow} from 'enzyme';
import React from 'react';
import {Progress} from './Progress';

/**
 * TESTS
 * it should render the different appearances
 * it should have extensible classes
 * it should set the color of the progress bar
 * it should take the percentage of the progress bar and apply it
 * it should accept the maximum number of steps
 * it should take the current step in relation to the maximum
 * it should render the text above the progress bar
 */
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
