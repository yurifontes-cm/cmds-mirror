import React from 'react';
import {shallow} from 'enzyme';
import {DirectLogo} from './DirectLogo';

describe('DirectLogo', () => {
    it('should render correctly', () => {
        const testComponent = shallow(<DirectLogo />);
        expect(testComponent).toMatchSnapshot();
    });
});