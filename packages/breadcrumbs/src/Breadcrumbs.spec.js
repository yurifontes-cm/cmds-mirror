import {mount, shallow} from 'enzyme';
import React from 'react';
import {Breadcrumbs} from './Breadcrumbs';

/**
 * Tests
 * It should render the breadcrumbs with data provided
 * It shouldn't attempt to render if the data structure is incorrect
 * It should handle if you don't provide an id
 *
 */
describe('Breadcrumbs', () => {
    it('should render', () => {
        const wrapper = mount(
            <Breadcrumbs
                data={[
                    {
                        displayValue: 'Hello world',
                        id: 'a',
                        url: 'https://cmds.campmon.com/',
                    },
                    {
                        displayValue: 'Good morning',
                        id: 'b',
                        url: 'https://cmds.campmon.com/',
                    },
                    {
                        displayValue: 'Buona notte',
                        id: 'c',
                        url: 'https://cmds.campmon.com/',
                    },
                ]}
            />
        );

        expect(wrapper).toMatchSnapshot();
    });
});
