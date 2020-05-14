import {render, fireEvent} from '@testing-library/react';
import React from 'react';
import {Divider} from './Divider';

/**
 * TESTS
 * it should render with each of the spacing values provided
 * 'small',
            'base',
            'large',
            'x-large',
            '2x-large',
 */
describe('Divider', () => {

    it('should render no spacing by default', () => {
        const {container} = render(<Divider />);

        expect(container.querySelector('.cmds-divider')).toBeTruthy();
    });

    it('should render with small spacing', () => {
        const {container} = render(<Divider spacing="small" />);

        expect(container.querySelector('.cmds-divider--spacing-small')).toBeTruthy();
    });

    it('should render with base spacing', () => {
        const {container} = render(<Divider spacing="base" />);

        expect(container.querySelector('.cmds-divider--spacing-base')).toBeTruthy();
    });

    it('should render with large spacing', () => {
        const {container} = render(<Divider spacing="large" />);

        expect(container.querySelector('.cmds-divider--spacing-large')).toBeTruthy();
    });

    it('should render with x-large spacing', () => {
        const {container} = render(<Divider spacing="x-large" />);

        expect(container.querySelector('.cmds-divider--spacing-x-large')).toBeTruthy();
    });

    it('should render with xx large spacing', () => {
        const {container} = render(<Divider spacing="xx-large" />);

        expect(container.querySelector('.cmds-divider--spacing-xx-large')).toBeTruthy();
    });

    it('should not render an option we do not control', () => {
        const {container} = render(<Divider spacing="5x-large" />);

        expect(container.querySelector('.cmds-divider--spacing-5x-large')).toBeFalsy();
    });
});
