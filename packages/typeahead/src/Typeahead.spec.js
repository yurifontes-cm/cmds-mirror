import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Typeahead} from './Typeahead';

describe('Typeahead', () => {
    it('should render the correct qa hook', () => {
        const {container} = render(
            <div>
                <Typeahead
                    id="testing"
                    options={[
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

        expect(container.querySelectorAll('.qa-typeahead-testing').length).toEqual(1);
    });

    it('should only show the error message if it is invalid', () => {
        const {container} = render(
            <Typeahead
                id="error"
                options={[
                    {value: 'ryan', label: 'Ryan'},
                    {value: 'chris', label: 'Chris'},
                    {value: 'georgie', label: 'Georgie'},
                ]}
                placeholder="Select your name"
                errorMessage="yep its an error"
                isInvalid={true}
            />
        );

        expect(container.querySelectorAll('.qa-form-hint-error-hint').length).toEqual(1);
    });

    it('should show the creatable modifier', () => {
        const {container} = render(
            <Typeahead
                options={[
                    {value: 'ryan', label: 'Ryan'},
                    {value: 'chris', label: 'Chris'},
                    {value: 'georgie', label: 'Georgie'},
                ]}
                isCreateable={true}
            />
        );

        expect(container.querySelectorAll('.cmds-typeahead--creatable').length).toEqual(1);
    });

    it('should have connectRight functionality', () => {
        const {container} = render(
            <Typeahead
                id="error"
                options={[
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

        expect(container.querySelectorAll('.qa-wat').length).toEqual(1);
    });
});
