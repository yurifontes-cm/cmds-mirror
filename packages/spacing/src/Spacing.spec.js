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

    it('should render inside default size correctly when no props are used', () => {
        const wrapper = shallow(
            <Spacing>
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--inside-horizontal-none').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-vertical-none').length).toEqual(1);
    });

    it('should render inside horizontal size correctly', () => {
        const wrapper = shallow(
            <Spacing insideHorizontalSize="small">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--inside-horizontal-small').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-vertical-none').length).toEqual(1);
    });

    it('should render inside vertical size correctly', () => {
        const wrapper = shallow(
            <Spacing insideVerticalSize="small">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--inside-vertical-small').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-horizontal-none').length).toEqual(1);
    });

    it('should render outside size correctly', () => {
        const wrapper = shallow(
            <Spacing outsideSize="x-large">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--outside-x-large').length).toEqual(1);
    });

    it('should render children class correctly', () => {
        const wrapper = shallow(
            <Spacing childrenSize="medium">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--children-medium').length).toEqual(1);
    });

    it('should render inside size correctly with two inside values', () => {
        const wrapper = shallow(
            <Spacing insideVerticalSize="small" insideHorizontalSize="large">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--inside-vertical-small').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-horizontal-large').length).toEqual(1);
    });

    it('should render inside size correctly if both values are the same', () => {
        const wrapper = shallow(
            <Spacing insideHorizontalSize="small" insideVerticalSize="small">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--inside-horizontal-small').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-vertical-small').length).toEqual(1);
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

    it('should not render inside size with repeated name', () => {
        const wrapper = shallow(
            <Spacing insideVerticalSize="large" insideHorizontalSize="large">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--inside-large-large').length).toEqual(0);
    });

});
