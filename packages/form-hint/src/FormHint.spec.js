import {mount, shallow} from 'enzyme';
import React from 'react';
import {FormHint} from './FormHint';

describe('FormHint', () => {
    it('should work', () => {
        const wrapper = mount(<FormHint description="this would be under an input"
            id="yep"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should display an error if its invalid', () => {
        const wrapper = mount(<FormHint errorMessage="noooo"
            id="yep"
            isInvalid={true}
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should use the no block class if no block is specified', () => {
        const wrapper = mount(<FormHint block={false}
            errorMessage="noooo"
            id="yep"
            isInvalid={true}
                              />);

        expect(wrapper).toMatchSnapshot();
    });
});
