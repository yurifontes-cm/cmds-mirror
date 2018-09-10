import {shallow} from 'enzyme';
import React from 'react';
import {Lozenge} from './Lozenge';

/**
 * TESTS
 * It should render with children
 * It should extend the className
 * 
 */
describe('Lozenge', () => {
    it('should render', () => {
        const wrapper = shallow(
            <Lozenge>Developer</Lozenge>
        );

        expect(wrapper).toMatchSnapshot();
    });
});
