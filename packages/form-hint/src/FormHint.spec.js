import expect from 'expect';
import {mount, shallow} from 'enzyme';
import React from 'react';
import {FormHint} from './FormHint';

describe('FormHint', () => {
    it('should work', () => {
        const wrapper = mount(<FormHint id="yep" description="this would be under an input" />);

        expect(wrapper).toMatchSnapshot();
    });
});
