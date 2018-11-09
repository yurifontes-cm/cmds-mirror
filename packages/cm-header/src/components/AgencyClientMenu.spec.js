import React from 'react';
import {mount} from 'enzyme';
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
        const testComponent = mount(<AgencyClientMenu clients={clients} />);
        expect(testComponent).toMatchSnapshot();
    });
});
