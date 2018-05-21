import {mount, shallow} from 'enzyme';
import React from 'react';
import { Toggle } from './Toggle';

describe('Toggle', () => {
    it('should work', () => {
        expect(true).toBe(true);
    })

    it('should render `c-toggle` class', () => {
        const wrapper = shallow(<Toggle inputName="journey-switch"/>);

        expect(wrapper.prop('className')).toMatchSnapshot();
    });
});
