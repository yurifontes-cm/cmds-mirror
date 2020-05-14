import {AvatarMenu} from './AvatarMenu';
import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

describe('Avatar', () => {
    it('should display the name and avatar based on email', () => {
        const {container} = render(<AvatarMenu name="Chris" email="chrisw@campaignmonitor.com" />);

        expect(container).toMatchSnapshot();
    });
});
