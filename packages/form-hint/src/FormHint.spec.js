import {mount, shallow} from 'enzyme';
import React from 'react';
import {FormHint} from './FormHint';

describe('FormHint', () => {
    it('should render correctly', () => {
        const wrapper = mount(<FormHint description="this would be under an input"
            id="yep" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should display an error if its invalid', () => {
        const wrapper = mount(<FormHint errorMessage="noooo"
            id="yep"
            isInvalid={true} />);

        expect(wrapper.find('.is-invalid').length).toEqual(1);
        expect(wrapper.find('.is-invalid').text()).toEqual('noooo');
    });

    it('should render a description', () => {
        const wrapper = mount(<FormHint errorMessage="no" description="this would be under an input"
            id="yep" />);

        expect(wrapper.find('.cmds-form-hint').length).toEqual(1);
        expect(wrapper.find('.is-invalid').length).toEqual(0);
        expect(wrapper.find('.cmds-form-hint').text()).toEqual('this would be under an input');
    });

    it('should provide a qa hook based on the id', () => {
        const wrapper = mount(<FormHint errorMessage="no" description="this would be under an input"
            id="yep" />);

        expect(wrapper.find('.qa-form-hint-yep').length).toEqual(1);
    });

    it('should use the no block class if no block is specified', () => {
        const wrapper = mount(<FormHint block={false}
            errorMessage="noooo"
            id="yep"
            isInvalid={true} />);

        expect(wrapper.find('.cmds-form-hint--no-block').length).toEqual(1);
    });
});
