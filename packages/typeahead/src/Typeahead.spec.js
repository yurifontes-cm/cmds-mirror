import {mount, shallow} from 'enzyme';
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
    function mountTypeahead(props) {
        return mount(<Typeahead {...props} />);
    }

    it('should filter options based on the input typed', () => {
        const wrapper = mountTypeahead({items: ['jimmy', 'bob']});

        const input = wrapper.find('input');

        input.simulate('change', {target: {value: ''}});
        expect(wrapper.find('.cmds-typeahead-droplist').text()).toEqual('jimmybob');

        input.simulate('change', {target: {value: 'j'}});
        expect(wrapper.find('.cmds-typeahead-droplist').text()).toEqual('jimmy');

        input.simulate('change', {target: {value: 'b'}});
        expect(wrapper.find('.cmds-typeahead-droplist').text()).toEqual('bob');
    });

    it('should hide dropdown when an option is selected', () => {
        const wrapper = mountTypeahead({items: ['jimmy', 'bob']});

        wrapper.find('input').simulate('change', {target: {value: 'b'}});

        expect(wrapper.find('.cmds-typeahead-droplist').length).toEqual(1);
        wrapper.find('.cmds-typeahead-option').simulate('click');
        expect(wrapper.find('.cmds-typeahead-droplist').length).toEqual(0);
    });

    it('should use itemsToString default if not set', () => {
        const wrapper = mountTypeahead({items: [undefined, null]});

        wrapper.find('input').simulate('change', {target: {value: ''}});
        expect(wrapper.find('.cmds-typeahead-droplist').text()).toEqual('');
    });

    it('should use itemsToString func as string parser for list of items if set', () => {
        const wrapper = mountTypeahead({items: [{name: 'jimmy'}, {name: 'bob'}], itemToString: person => person.name});

        wrapper.find('input').simulate('change', {target: {value: ''}});
        expect(wrapper.find('.cmds-typeahead-droplist').text()).toEqual('jimmybob');
    });

    it('should show no results message if items length == 0', () => {
        const wrapper = mountTypeahead({items: [], itemToString: person => person.name});

        wrapper.find('input').simulate('change', {target: {value: ''}});
        expect(wrapper.find('.cmds-typeahead-droplist').text()).toMatchSnapshot();
    });
});
