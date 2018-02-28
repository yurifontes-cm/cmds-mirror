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
    it('should render with correct appearance', () => {
        const wrapper = mount(
            <Banner appearance="info">
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(wrapper).toMatchSnapshot();
    });
});
