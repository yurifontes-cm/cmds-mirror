import {render, fireEvent} from '@testing-library/react';
import React from 'react';
import {FormHint} from './FormHint';

describe('FormHint', () => {
    it('should render correctly', () => {
        const{container} = render(<FormHint description="this would be under an input"
            id="yep" />);

        expect(container).toMatchSnapshot();
    });

    it('should display an error if its invalid', () => {
        const{container} = render(<FormHint errorMessage="noooo"
            id="yep"
            isInvalid={true} />);

        expect(container.querySelector('.is-invalid')).toBeTruthy();
        expect(container.querySelector('.is-invalid').textContent).toContain('noooo');
    });

    it('should render a description', () => {
        const{container} = render(<FormHint errorMessage="no" description="this would be under an input"
            id="yep" />);

        expect(container.querySelector('.cmds-form-hint')).toBeTruthy();
        expect(container.querySelector('.is-invalid')).toBeFalsy();
        expect(container.querySelector('.cmds-form-hint').textContent).toContain('this would be under an input');
    });

    it('should provide a qa hook based on the id', () => {
        const{container} = render(<FormHint errorMessage="no" description="this would be under an input"
            id="yep" />);

        expect(container.querySelector('.qa-form-hint-yep')).toBeTruthy();
    });

    it('should use the no block class if no block is specified', () => {
        const{container} = render(<FormHint block={false}
            errorMessage="noooo"
            id="yep"
            isInvalid={true} />);

        expect(container.querySelector('.cmds-form-hint--no-block')).toBeTruthy();
    });
});
