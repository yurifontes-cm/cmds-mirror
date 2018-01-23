import {mount} from 'enzyme';
import React from 'react';
import {Box} from './Box';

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
