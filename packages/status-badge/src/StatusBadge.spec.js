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
    it('should show result and status and value', () => {
        const {container} = render(
            <StatusBadge
                data={{value: 16.4, result: 'growth', status: 'positive'}}
                id="positive-growth-value"
            />);
        expect(container.querySelector('.cmds-status-badge').textContent).toEqual('positive change+16.4%');
    });
});
