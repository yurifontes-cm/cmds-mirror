import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Spinner} from './Spinner';

/**
 * TESTS
 * it should have extensible classes
 * it should accept alignment options
 * it should accept size options
 */
describe('Spinner', () => {
    it('render correctly', () => {
        const {container} = render(<Spinner />);

        expect(container).toMatchSnapshot();
    });

    it('should render size small', () => {
        const {container} = render(<Spinner size="small" />);

        expect(container).toMatchSnapshot();
    });

    it('should render size large', () => {
        const {container} = render(<Spinner size="large" />);

        expect(container).toMatchSnapshot();
    });

    it('should accept center alignment', () => {
        const {container} = render(<Spinner align="center"
            size="large"
                                />);

        expect(container).toMatchSnapshot();
    });
});
