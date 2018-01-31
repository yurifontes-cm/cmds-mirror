import {mount} from 'enzyme';
import React from 'react';
import {Tooltip} from './Tooltip';

describe('Tooltip', () => {
    it('should render', () => {
        const wrapper = mount(
            <Tooltip>Hey I’m just a little tooltip! 👋</Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should not show when `cssControlled` property is set to `false`', () => {
        const wrapper = mount(
            <Tooltip cssControlled={false}>Hey I’m just a little tooltip! 👋</Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should not show when `cssControlled` property and `isActive` property is set to `false`', () => {
        const wrapper = mount(
            <Tooltip
                cssControlled={false}
                isActive={false}
            >
                Hey I’m just a little tooltip! 👋
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show when `cssControlled` property is set to `false` and `isActive` property is set to `true`', () => {
        const wrapper = mount(
            <Tooltip
                cssControlled={false}
                isActive={true}
            >
                Hey I’m just a little tooltip! 👋
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at bottom-center position when `position` property is set to `bottom-center`', () => {
        const wrapper = mount(
            <Tooltip position="bottom-center">
                Hey I’m just a little tooltip! 👋
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at bottom-left position when `position` property is set to `bottom-left`', () => {
        const wrapper = mount(
            <Tooltip position="bottom-left">
                Hey I’m just a little tooltip! 👋
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at bottom-right position when `position` property is set to `bottom-right`', () => {
        const wrapper = mount(
            <Tooltip position="bottom-right">
                Hey I’m just a little tooltip! 👋
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at left-middle position when `position` property is set to `left-middle`', () => {
        const wrapper = mount(
            <Tooltip position="left-middle">
                Hey I’m just a little tooltip! 👋
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at right-middle position when `position` property is set to `right-middle`', () => {
        const wrapper = mount(
            <Tooltip position="right-middle">
                Hey I’m just a little tooltip! 👋
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at top-center position when `position` property is set to `top-center`', () => {
        const wrapper = mount(
            <Tooltip position="top-center">
                Hey I’m just a little tooltip! 👋
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at top-left position when `position` property is set to `top-left`', () => {
        const wrapper = mount(
            <Tooltip position="top-left">
                Hey I’m just a little tooltip! 👋
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at top-right position when `position` property is set to `top-right`', () => {
        const wrapper = mount(
            <Tooltip position="top-right">
                Hey I’m just a little tooltip! 👋
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should have width of 100 pixels when `width` property is set to `100`', () => {
        const wrapper = mount(
            <Tooltip width="100">
                Hey I’m just a little tooltip! 👋
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

});
