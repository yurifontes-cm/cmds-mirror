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

    it('should not render a size we have not defined', () => {
        const wrapper = mount(
            <Spacing size="humungous-af">
                hello
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--humungous-af-base').length).toEqual(0);
    });

    it('should not render a type we have not defined', () => {
        const wrapper = mount(
            <Spacing type="everywhere">
                hello
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--inside-everywhere').length).toEqual(0);
    });
});
