import React from 'react';
import {shallow} from 'enzyme';
import {SkipLinks} from './SkipLinks';

describe('SkipLinks', () => {
    it('should render correctly', () => {
        const testComponent = shallow(<SkipLinks />);
        expect(testComponent).toMatchSnapshot();
    });
});
