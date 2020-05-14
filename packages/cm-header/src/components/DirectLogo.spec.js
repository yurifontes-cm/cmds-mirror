import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {DirectLogo} from './DirectLogo';

describe('DirectLogo', () => {
    it('should render correctly', () => {
        const {container} = render(<DirectLogo />);
        expect(container).toMatchSnapshot();
    });
});