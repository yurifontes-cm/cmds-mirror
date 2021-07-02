import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Steps} from './index';
import {StepsIcon} from '@cmds/icon';

describe('Steps', () => {
    it('shows a StepsIcon', () => {
        const {container} = render(<Steps />);

        expect(container.querySelector('.cmds-icon')).toBeTruthy();
    });

    it('shows the correct status', () => {
        const {container} = render(<Steps status="inactive"/>);

        expect(container.querySelector('.cmds-steps.cmds-steps--inactive')).toBeTruthy();
    });

    it('shows the children of the Step', () => {
        const {container} = render(<Steps status="active">🌶</Steps>);

        expect(container.querySelector('.cmds-steps.cmds-steps--active')).toBeTruthy();
        expect(container.querySelector('.cmds-steps.cmds-steps--active').textContent).toContain('🌶');
    });

    it('does not show children when inactive', () => {
        const {container} = render(<Steps status="inactive">🌶</Steps>);

        expect(container.querySelector('.cmds-steps__content')).toBeFalsy();
    });

    it('applies large spacing by default', () => {
        const {container} = render(<Steps status="active">🌶</Steps>);

        expect(container.querySelector('.cmds-steps.cmds-steps--spacing-large')).toBeTruthy();
    });

    it('applies correct spacing', () => {
        const {container} = render(<Steps status="active" spacing="none">🌶</Steps>);

        expect(container.querySelector('.cmds-steps.cmds-steps--spacing-none')).toBeTruthy();
    });
});
