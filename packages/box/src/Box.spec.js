import {mount} from 'enzyme';
import React from 'react';
import {Box} from './Box';

/**
 * TESTS
 * it should render its children
 * it should render the dark appearance
 * it should render the light apperaance by default
 */
describe('Box', () => {
    it('should render', () => {
        const wrapper = mount(
            <Box>
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(wrapper).toMatchSnapshot();
    });
});
