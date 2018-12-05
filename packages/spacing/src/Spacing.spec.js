import {mount, shallow} from 'enzyme';
import React from 'react';
import { Spacing } from './Spacing';

describe('Spacing', () => {
    it('should render correctly', () => {
        const wrapper = shallow(
            <Spacing>
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render size correctly', () => {
        const wrapper = shallow(
            <Spacing size="small">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render type correctly', () => {
        const wrapper = shallow(
            <Spacing type="outside">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render size and type correctly', () => {
        const wrapper = shallow(
            <Spacing size="small" type="inside-vertical">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render children when passed in', () => {
        const wrapper = shallow(
            <Spacing>
                <div>hello</div>
                <button className="cmds-button">button</button>
            </Spacing>
        );

        expect(wrapper.find('button').prop('className')).toEqual('cmds-button');
    });
});
