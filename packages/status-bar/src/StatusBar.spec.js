import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {StatusBar} from './StatusBar';

describe('StatusBar', () => {
    it('should render the status bar', () => {
        const {container} = render(<StatusBar level={2} />);

        expect(container.querySelector('.cmds-status-bar--2')).toBeTruthy();
    });
});
