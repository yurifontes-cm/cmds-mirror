import {shallow} from 'enzyme';
import React from 'react';
import {StatusBar} from './index';

describe('StatusBar', () => {
    it('should render the status bar', () => {
        const wrapper = shallow(<StatusBar status={2} />);

        expect(wrapper.find('.c-status-bar--2').length).toEqual(1);
    });
});
