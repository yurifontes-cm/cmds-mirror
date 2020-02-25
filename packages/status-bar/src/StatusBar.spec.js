import {shallow} from 'enzyme';
import React from 'react';
import {StatusBar} from './StatusBar';

describe('StatusBar', () => {
    it('should render the status bar', () => {
        const wrapper = shallow(<StatusBar level={2} />);

        expect(wrapper.find('.cmds-status-bar--2').length).toEqual(1);
    });
});
