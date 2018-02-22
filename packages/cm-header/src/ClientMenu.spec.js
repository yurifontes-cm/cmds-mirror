import React from 'react';
import {mount} from 'enzyme';
import {ClientMenu} from './ClientMenu';

describe('ClientMenu', () => {
    const clients = [
        {
            id: '1',
            name: 'bob'
        },
        {
            id: '2',
            name: 'jimmy'
        }
    ];

    it('should render the clients', () => {
        const testComponent = mount(<ClientMenu clients={clients} />);
        expect(testComponent).toMatchSnapshot();
    });
})
