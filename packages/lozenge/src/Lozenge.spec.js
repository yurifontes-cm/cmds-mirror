import {shallow} from 'enzyme';
import React from 'react';
import {Lozenge} from './Lozenge';

describe('Lozenge', () => {
    it('should render', () => {
        const wrapper = shallow(
            <Lozenge>Developer</Lozenge>
        );

        expect(wrapper).toMatchSnapshot();
    });
});
