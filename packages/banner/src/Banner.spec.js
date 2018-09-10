import {mount} from 'enzyme';
import React from 'react';
import {Banner} from './Banner';

/**
 * TESTS
 * static propTypes = {
        appearance: PropTypes.oneOf([
            'error',
            'info',
            'success',
        ]),
        children: PropTypes.node.isRequired,
    };

    // it should render its children correctly

    // it should render with each provided appearance
            // error
            // info
            // success
 */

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
