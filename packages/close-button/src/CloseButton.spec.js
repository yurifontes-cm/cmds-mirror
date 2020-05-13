import React from 'react';
import {CloseButton} from './index';
import {render, fireEvent} from '@testing-library/react';

describe('CloseButton', () => {
    it('should have a working qaHook', () => {

        const {container} = render(<CloseButton qaHook="hook-test" />);

        const qaHook = container.querySelector('.qa-hook-test');

        expect(qaHook).toBeTruthy();
    })
});
