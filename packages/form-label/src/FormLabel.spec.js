import {mount, shallow} from 'enzyme';
import React from 'react';
import {FormLabel} from './index';

describe('FormLabel', () => {
    it('should render label', () => {
        const wrapper = mount(
            <FormLabel type="single" htmlFor="single-id">
                This is label
            </FormLabel>
        );

        expect(wrapper.find('label').length).toEqual(1);
    });

    it('should render legend', () => {
        const wrapper = mount(<FormLabel type="multi">This is label</FormLabel>);

        expect(wrapper.find('legend').length).toEqual(1);
    });
});
