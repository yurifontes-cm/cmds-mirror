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

    it('should render dark appearance', () => {
        const wrapper = shallow(
            <Lozenge appearance="dark">
                Yo
            </Lozenge>
        );

        expect(wrapper.find('.cmds-lozenge--dark').length).toEqual(1);
    });
});

