import {mount, shallow, render} from 'enzyme';
import React from 'react';
import {Typeahead} from './Typeahead';

/**
 * TESTS
 * it should accept the errorMessage, but only show if isInvalid is set to true
 * it should accept isDisabled and disable the typeahead
 * it should hide the label
 * it should accept an array of objects or an array of strings as items
 * it should accept the item to string function
 * it should set the label
 * it should accept the onChange callback function
 * it should accept the onSelect callback function
 * it should set the placeholder
 * it should set onChange to a no op function by default
 * it should set onSelect to a no op function by default
 * it should provide an itemtoString function by default
 */

describe('Typeahead', () => {
    it('should render correctly', () => {
        const wrapper = render(
            <Typeahead
                data={[
                    {value: 'ryan', label: 'Ryan'},
                    {value: 'chris', label: 'Chris'},
                    {value: 'georgie', label: 'Georgie'},
                ]}
                placeholder="Select your name"
            />
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should only show the error message if it is invalid', () => {
        const wrapper = mount(
            <Typeahead
                id="error"
                data={[
                    {value: 'ryan', label: 'Ryan'},
                    {value: 'chris', label: 'Chris'},
                    {value: 'georgie', label: 'Georgie'},
                ]}
                placeholder="Select your name"
                errorMessage="yep its an error"
                isInvalid={true}
            />
        );

        expect(wrapper.find('.cmds-form-hint').length).toEqual(1);
    });
});
