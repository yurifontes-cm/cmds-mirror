import {mount} from 'enzyme';
import React from 'react';
import {Banner} from './Banner';

describe('Banner', () => {
    it('should render', () => {
        const wrapper = mount(
            <Banner>
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(wrapper).toMatchSnapshot();
    });
});
