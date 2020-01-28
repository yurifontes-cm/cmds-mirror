import {mount, render} from 'enzyme';
import React from 'react';
import {Tooltip} from './Tooltip';

describe('Tooltip', () => {
    it('should have the correct qa hook', () => {
        const wrapper = mount(
            <Tooltip id="test-1-tip">
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper.find('.qa-tooltip-test-1-tip').length).toEqual(1);
    });

    it('should be CSS controlled by default (return empty object)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip__box').props().style).toEqual({});
    });

    it('should always be visible if isActive is true', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" isActive={true}>
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip__inner').props().style.display).toEqual('block');
    });

    it('should never be visible when isActive is false and cssControlled is false', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" cssControlled={false} isActive={false}>
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip__inner').props().style.display).toEqual('none');
        wrapper.find('.cmds-tooltip__trigger').simulate('mouseOver');
        expect(wrapper.find('.cmds-tooltip__inner').props().style.display).toEqual('none');
    });

    it('should output correct position (top left)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="top-left">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--top-left').length).toEqual(1);
    });

    it('should output correct position (bottom left)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="bottom-left">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--bottom-left').length).toEqual(1);
    });

    it('should output correct position (bottom right)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="bottom-right">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--bottom-right').length).toEqual(1);
    });

    it('should output correct position (top right)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="top-right">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--top-right').length).toEqual(1);
    });

    it('should output correct position (right middle)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="right-middle">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--right-middle').length).toEqual(1);
    });

    it('should output correct position (left middle)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="left-middle">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--left-middle').length).toEqual(1);
    });

    it('should output correct offset (top left)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="top-left" offset="2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--top-left').length).toEqual(1);
        expect(wrapper.find('.cmds-tooltip__inner').props().style.left).toEqual(['2px']);
    });

    it('should output correct offset (bottom left)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="bottom-left" offset="2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--bottom-left').length).toEqual(1);
        expect(wrapper.find('.cmds-tooltip__inner').props().style.left).toEqual(['2px']);
    });

    it('should output correct offset (bottom right)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="bottom-right" offset="2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--bottom-right').length).toEqual(1);
        expect(wrapper.find('.cmds-tooltip__inner').props().style.right).toEqual(['2px']);
    });

    it('should output correct offset (top right)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="top-right" offset="2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--top-right').length).toEqual(1);
        expect(wrapper.find('.cmds-tooltip__inner').props().style.right).toEqual(['2px']);
    });

    it('should output correct offset (left middle)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="left-middle" offset="5">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--left-middle').length).toEqual(1);
        expect(wrapper.find('.cmds-tooltip__inner').props().style.top).toEqual(['calc(50% + 5px)']);
    });

    it('should output correct offset (right middle)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="right-middle" offset="2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--right-middle').length).toEqual(1);
        expect(wrapper.find('.cmds-tooltip__inner').props().style.top).toEqual(['calc(50% + 2px)']);
    });

    it('should output correct arrow offset (top left)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="top-left" offsetArrow="5">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--top-left').length).toEqual(1);
        expect(wrapper.find('.cmds-tooltip__arrow').props().style.left).toEqual(['5px']);
    });

    it('should output correct arrow offset (bottom left)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="bottom-left" offsetArrow="6">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--bottom-left').length).toEqual(1);
        expect(wrapper.find('.cmds-tooltip__arrow').props().style.left).toEqual(['6px']);
    });

    it('should output correct arrow offset (bottom right)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="bottom-right" offsetArrow="2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--bottom-right').length).toEqual(1);
        expect(wrapper.find('.cmds-tooltip__arrow').props().style.right).toEqual(['2px']);
    });

    it('should output correct arrow offset (top right)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="top-right" offsetArrow="-2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--top-right').length).toEqual(1);
        expect(wrapper.find('.cmds-tooltip__arrow').props().style.right).toEqual(['-2px']);
    });

    it('should output correct arrow offset (left middle)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="left-middle" offsetArrow="-2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--left-middle').length).toEqual(1);
        expect(wrapper.find('.cmds-tooltip__arrow').props().style.bottom).toEqual(['calc(50% - -2px)']);
    });

    it('should output correct arrow offset (right middle)', () => {
        const wrapper = mount(
            <Tooltip id="test-tooltip" position="right-middle" offsetArrow="-4">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(wrapper.find('.cmds-tooltip--right-middle').length).toEqual(1);
        expect(wrapper.find('.cmds-tooltip__arrow').props().style.bottom).toEqual(['calc(50% - -4px)']);
    });
});
