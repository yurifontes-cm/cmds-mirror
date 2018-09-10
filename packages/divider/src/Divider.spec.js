import {shallow} from 'enzyme';
import React from 'react';
import {Divider} from './Divider';

/**
 * TESTS
 * it should render with each of the spacing values provided
 * 'small',
            'base',
            'large',
            'x-large',
            '2x-large',
 */
describe('Divider', () => {
    it('should render a divider with 2x spacing', () => {
        const testComponent = shallow(<Divider />);

        expect(testComponent).toMatchSnapshot();
    });
});
