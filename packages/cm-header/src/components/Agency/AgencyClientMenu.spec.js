import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {AgencyClientMenu} from './AgencyClientMenu';

describe('AgencyClientMenu', () => {
    const clients = [
        {
            id: '1',
            name: 'bob',
        },
        {
            id: '2',
            name: 'jimmy',
        },
    ];

    it('should render the clients', () => {
        const {container} = render(<AgencyClientMenu clients={clients} id="clients" />);
        expect(container).toMatchSnapshot();
    });
});
