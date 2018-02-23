import {shallow} from 'enzyme';
import React from 'react';
import {Divider} from './Divider';

describe('Divider', () => {
    it('should render a divider with 2x spacing', () => {
        const testComponent = shallow(<Divider />);

        expect(testComponent).toMatchSnapshot();
    });
});
