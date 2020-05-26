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
});
