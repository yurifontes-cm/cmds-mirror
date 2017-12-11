import expect from 'expect';
import {mount, shallow} from 'enzyme';
import React from 'react';
import {Input} from './Input';

describe('Input', () => {
    it('should render correctly', () => {
        const wrapper = mount(<Input id="yep" label="Standard input" />);

        expect(wrapper).toMatchSnapshot();
    });
});
