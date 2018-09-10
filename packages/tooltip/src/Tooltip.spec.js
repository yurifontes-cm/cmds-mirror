import {mount} from 'enzyme';
import React from 'react';
import {Tooltip} from './Tooltip';

/**
 * TESTS
 * it should accept children
 * it should accept a cssControlled hover prop
 * it should accept an isActive prop
 * it should set if it's inline (within a paragraph of text)
 * it should set the tooltip positions to each of the following
 * 'bottom-center',
    'bottom-left',
    'bottom-right',
    'left-middle',
    'right-middle',
    'top-center',
    'top-left',
    'top-right',
    it should set the width of the tooltip and accept a string or number

    it should set css controlled by default to true
    it should set the position bottom-center by default
 * 
 */

describe('Tooltip', () => {
    it('should render', () => {
        const wrapper = mount(
            <Tooltip id="test-1-tip">
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show id', () => {
        const wrapper = mount(
            <Tooltip id="test-2-tip">
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should not show when `cssControlled` property is set to `false`', () => {
        const wrapper = mount(
            <Tooltip
                cssControlled={false}
                id="test-3-tip"
            >
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should not show when `cssControlled` property and `isActive` property is set to `false`', () => {
        const wrapper = mount(
            <Tooltip
                cssControlled={false}
                id="test-4-tip"
                isActive={false}
            >
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show when `cssControlled` property is set to `false` and `isActive` property is set to `true`', () => {
        const wrapper = mount(
            <Tooltip
                cssControlled={false}
                id="test-5-tip"
                isActive={true}
            >
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should use `div` instead of `span` when `isInline` property is set to `false`', () => {
        const wrapper = mount(
            <Tooltip
                id="test-6-tip"
                isInline={false}
            >
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at bottom-center position when `position` property is set to `bottom-center`', () => {
        const wrapper = mount(
            <Tooltip
                id="test-7-tip"
                position="bottom-center"
            >
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at bottom-left position when `position` property is set to `bottom-left`', () => {
        const wrapper = mount(
            <Tooltip
                id="test-8-tip"
                position="bottom-left"
            >
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at bottom-right position when `position` property is set to `bottom-right`', () => {
        const wrapper = mount(
            <Tooltip
                id="test-9-tip"
                position="bottom-right"
            >
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at left-middle position when `position` property is set to `left-middle`', () => {
        const wrapper = mount(
            <Tooltip
                id="test-10-tip"
                position="left-middle"
            >
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at right-middle position when `position` property is set to `right-middle`', () => {
        const wrapper = mount(
            <Tooltip
                id="test-11-tip"
                position="right-middle"
            >
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at top-center position when `position` property is set to `top-center`', () => {
        const wrapper = mount(
            <Tooltip
                id="test-12-tip"
                position="top-center"
            >
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at top-left position when `position` property is set to `top-left`', () => {
        const wrapper = mount(
            <Tooltip
                id="test-13-tip"
                position="top-left"
            >
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should show at top-right position when `position` property is set to `top-right`', () => {
        const wrapper = mount(
            <Tooltip
                id="test-14-tip"
                position="top-right"
            >
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should have width of 100 pixels when `width` property is set to `100` ', () => {
        const wrapper = mount(
            <Tooltip
                id="test-15-tip"
                width="100"
            >
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper).toMatchSnapshot();
    });

});
