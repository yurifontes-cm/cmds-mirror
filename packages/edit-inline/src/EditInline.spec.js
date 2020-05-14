import {render, fireEvent} from '@testing-library/react';
import React, {Component} from 'react';
import {EditInline} from './EditInline';

describe('EditInline', () => {
    it('should render', () => {
        const {container} = render(<EditInline editButtonText="Rename"
            id="default"
            isEditable={false}
            textValue={'bob'} />);

        expect(container).toMatchSnapshot();
    });

    it('should have the correct qa hook', () => {
        const {container} = render(<EditInline editButtonText="Rename"
            id="default"
            isEditable={false}
            textValue={'bob'} />);

            expect(container.querySelector('.qa-edit-inline-button-default')).toBeTruthy();
    })


});
