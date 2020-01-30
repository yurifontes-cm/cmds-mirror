import {mount, shallow, render} from 'enzyme';
import React from 'react';
import {Typeahead} from './Typeahead';

describe('Typeahead', () => {
    it('should render the correct qa hook', () => {
        const wrapper = render(
            <div>
                <Typeahead
                    id="testing"
                    data={[
                        {value: 'ryan', label: 'Ryan'},
                        {value: 'chris', label: 'Chris'},
                        {value: 'georgie', label: 'Georgie'},
                    ]}
                    placeholder="Select your name"
                    errorMessage="yep its an error"
                    isInvalid={true}
                    connectRight={<div className="qa-wat">wat</div>}
                />
            </div>
        );

        expect(wrapper.find('.qa-typeahead-testing').length).toEqual(1);
    });

    it('should only show the error message if it is invalid', () => {
        const wrapper = render(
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

        expect(wrapper.find('.qa-form-hint-error-hint').length).toEqual(1);
    });

    it('should show the creatable modifier', () => {
        const wrapper = render(
            <Typeahead
                data={[
                    {value: 'ryan', label: 'Ryan'},
                    {value: 'chris', label: 'Chris'},
                    {value: 'georgie', label: 'Georgie'},
                ]}
                isCreatable={true}
            />
        );

        expect(wrapper.find('.cmds-typeahead--creatable').length).toEqual(1);
    });

    it('should have connectRight functionality', () => {
        const wrapper = render(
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
                connectRight={<div className="qa-wat">wat</div>}
            />
        );

        expect(wrapper.find('.qa-wat').length).toEqual(1);
    });
});
