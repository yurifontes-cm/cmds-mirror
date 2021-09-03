import React, {useContext} from 'react';
import {DarkModeProvider} from './index';

import {render, screen, waitFor, fireEvent} from '@testing-library/react';
import {DarkModeContext} from './DarkModeContext';
import { Theme } from './Theme';

const FEATURE_FOR_DARK_MODE = 580;

const createMockPromiseResponse = (isFFEnabled) => {
    return new Promise((resolve) => {
        resolve({
            ok: true,
            json: () => Promise.resolve({data: {580: isFFEnabled}}),
        });
    });
};

const TestChildComponent = () => {
    const {theme} = useContext(DarkModeContext);
    return <React.Fragment>{theme}</React.Fragment>;
};

describe('Dark mode provider', () => {
    beforeEach(() => {
        global.fetch = jest.fn();
    });

    afterEach(() => {
        global.fetch.mockClear();
        delete global.fetch;
    });

    it('should set theme to dark when FF enabled', async () => {
        global.fetch.mockResolvedValueOnce(createMockPromiseResponse(true));
        render(
            <DarkModeProvider>
                <TestChildComponent />
            </DarkModeProvider>
        );

        await waitFor(() => expect(screen.getByText(Theme.DARK)).toBeInTheDocument());
    });
});
