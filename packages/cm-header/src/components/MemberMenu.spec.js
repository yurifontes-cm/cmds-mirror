import React from 'react';
import {MemberMenu} from './MemberMenu';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

describe('SecondaryMenu', () => {
    it('should render correctly for direct', () => {
        const {container} = render(<MemberMenu permissions={{isAdmin: true}} accountType="Direct" />);
        expect(container).toMatchSnapshot();
    });

    it('should render correctly for agency', () => {
        const {container} = render(<MemberMenu permissions={{isAdmin: true}} accountType="Agency" />);
        expect(container).toMatchSnapshot();
    });
});
