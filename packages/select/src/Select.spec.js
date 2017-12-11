import expect from 'expect';
import {mount, shallow} from 'enzyme';
import React from 'react';
import {Select} from './Select';

describe('Select', () => {
    it('should render correctly', () => {
        const wrapper = mount(
            <Select id="yep">
                <option>wat</option>
                <option>hokay</option>
                <option>yeaaay</option>
            </Select>
        );

        expect(wrapper).toMatchSnapshot();
    });
});
