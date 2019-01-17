import React from 'react';
import {mount, shallow} from 'enzyme';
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
        const testComponent = shallow(<AgencyClientMenu clients={clients} />);
        expect(testComponent).toMatchSnapshot();
    });
});
