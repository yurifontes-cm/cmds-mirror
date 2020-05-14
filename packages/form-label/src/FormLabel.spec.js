import {render, fireEvent} from '@testing-library/react';
import React from 'react';
import {FormLabel} from './index';

describe('FormLabel', () => {
    it('should render label', () => {
        const {container} = render(
            <FormLabel type="single" htmlFor="single-id">
                This is label
            </FormLabel>
        );

        expect(container.querySelector('label')).toBeTruthy();
    });

    it('should render legend', () => {
        const {container} = render(<FormLabel type="multi">This is label</FormLabel>);

        expect(container.querySelector('legend')).toBeTruthy();
    });
});
