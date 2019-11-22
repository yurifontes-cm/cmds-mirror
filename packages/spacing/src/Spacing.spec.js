import {mount, shallow} from 'enzyme';
import React from 'react';
import {Spacing} from './Spacing';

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

       
        expect(wrapper.find('.cmds-spacing--inside-bottom-none').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-top-none').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-left-none').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-right-none').length).toEqual(1);
    });

    it('should render inside horizontal size correctly', () => {
        const wrapper = shallow(
            <Spacing insideHorizontalSize="small">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );


        expect(wrapper.find('.cmds-spacing--inside-left-small').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-right-small').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-top-none').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-bottom-none').length).toEqual(1);
    });

    it('should render inside vertical size correctly', () => {
        const wrapper = shallow(
            <Spacing insideVerticalSize="small">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--inside-top-small').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-left-none').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-bottom-small').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-right-none').length).toEqual(1);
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

    it('should render inside size correctly', () => {
        const wrapper = shallow(
            <Spacing insideSize="large">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--inside-top-large').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-left-large').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-bottom-large').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-right-large').length).toEqual(1);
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
        const wrapper = mount(<Spacing size="humungous-af">hello</Spacing>);

        expect(wrapper.find('.cmds-spacing--humungous-af-base').length).toEqual(0);
    });

    it('should not render a type we have not defined', () => {
        const wrapper = mount(<Spacing type="everywhere">hello</Spacing>);

        expect(wrapper.find('.cmds-spacing--inside-everywhere').length).toEqual(0);
    });

    it('should not render inside size with repeated name', () => {
        const wrapper = shallow(
            <Spacing insideVerticalSize="large" insideHorizontalSize="large">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--inside-top-large').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-left-large').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-bottom-large').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-right-large').length).toEqual(1);
    });

    it('should override less specific sizes with more specific sizes', () => {
        const wrapper = shallow(
            <Spacing insideVerticalSize="large" insideHorizontalSize="large" topSize="tiny">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(wrapper.find('.cmds-spacing--inside-top-tiny').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-left-large').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-bottom-large').length).toEqual(1);
        expect(wrapper.find('.cmds-spacing--inside-right-large').length).toEqual(1);
    });
});
