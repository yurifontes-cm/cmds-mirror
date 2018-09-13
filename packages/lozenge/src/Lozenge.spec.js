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

    it('should render its children', () => {
        const wrapper = shallow(
            <Lozenge>
                <p className="qa-test-lozenge">wow</p>
            </Lozenge>
        );

        expect(wrapper.find('.qa-test-lozenge').length).toEqual(1);
    });

    it('should have an extensible className', () => {
        const wrapper = shallow(
            <Lozenge className="bob">
                Yo
            </Lozenge>
        );

        expect(wrapper.find('.bob').length).toEqual(1);
    });
});

