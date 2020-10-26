import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {StatusBadge} from './StatusBadge';

/**
 * TESTS
 * it should render the value of the growth or reduction
 * it should render the different types of results: growth, neutral, reduction
 * it should show the type of change: empty, negative, neutral, positive
 *
*/

describe('StatusBadge', () => {
    it('should show positive result, growth status, and 16.4 value', () => {
        const {container} = render(
            <StatusBadge
                data={{value: 16.4, result: 'growth', status: 'positive'}}
                id="positive-growth-value"
            />);
        expect(container.querySelector('.cmds-status-badge').textContent).toEqual('positive change+16.4%');
    });

    it('should show negative result, reduction status, and 19.5 value', () => {
        const {container} = render(
            <StatusBadge
                data={{value: 19.5, result: 'reduction', status: 'negative'}}
                id="negative-reduction-value"
            />);
        expect(container.querySelector('.cmds-status-badge').textContent).toEqual('negative change–19.5%');
    });

    it('should show empty badge', () => {
        const {container} = render(
            <StatusBadge
                id="empty"
            />);
        expect(container.querySelector('.cmds-status-badge').textContent).toEqual('—Not enough data to compare');
    });

    it('should show neutral result, and 0 value', () => {
        const {container} = render(
            <StatusBadge
                data={{value: 0, result: 'neutral'}}
                id="neutral-zero-value"
            />);
        expect(container.querySelector('.cmds-status-badge').textContent).toEqual('—0.0%');
    });
});
