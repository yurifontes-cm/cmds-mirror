import React from 'react';
import {shallow} from 'enzyme';
import {Logo} from './Logo';

describe('Logo', () => {
    it('should render correctly', () => {
        const testComponent = shallow(<Logo />);
        expect(testComponent).toMatchSnapshot();
    });
});