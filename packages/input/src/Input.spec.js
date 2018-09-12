import {mount, shallow} from 'enzyme';
import React from 'react';
import {Input} from './Input';

/**
 * TESTS:
 * it should render correctly
 * it should render with placeholder
 * it should render its description
 * it should show the required star
 * it should only show the error message if it is invalid
 * it should render disabled
 * it should set the max length
 * it should set its defaults
 * it should accept type
 * it should hide the label
 * it should have an extensible classname
 * it should set the qa-hook by default based on the id
 */

describe('Input', () => {
    it('should render correctly', () => {
        const wrapper = shallow(<Input id="yep"
            label="Standard input"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with placeholder', () => {
        const wrapper = shallow(<Input id="yep"
            label="Place"
            placeholder="this is one"
        />);

        expect(wrapper.find('input[placeholder="this is one"]').length).toEqual(1);
    });

});
