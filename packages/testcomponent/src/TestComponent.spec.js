import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {TestComponent} from './';

describe('TestComponent', () => {
    it('should render', () => {
        const {container} = render(
            <TestComponent>
                This is a test
            </TestComponent>
        );

       expect(container).toBeTruthy();
    });

});
