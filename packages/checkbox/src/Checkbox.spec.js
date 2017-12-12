import expect from 'expect';
import {mount, shallow} from 'enzyme';
import React from 'react';
import {Checkbox} from './Checkbox';

describe('Checkbox', () => {
    it('should render', () => {
        const wrapper = mount(<Checkbox id="book-copy"
            label="Please send me a copy of the book"
                              />);

        expect(wrapper).toMatchSnapshot();
    });
});
