import React from 'react';
import {DarkModeProvider} from './index';

import {render, fireEvent} from '@testing-library/react';

describe('Dark mode provider', () => {
    it('should render Provider lol', () => {
        const {container} = render(<DarkModeProvider />);

        expect(container).toMatchSnapshot();
    });
});
