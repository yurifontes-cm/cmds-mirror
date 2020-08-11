import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Tooltip} from './Tooltip';
import {TooltipPopover} from './TooltipPopover';


describe('Tooltip', () => {
    it('should have the correct qa hook', () => {
        const {container} = render(
            <Tooltip id="test-1-tip">
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(container.querySelectorAll('.qa-tooltip-test-1-tip').length).toEqual(1);
    });

    it('should output correct custom width', () => {
        const {container} = render(
            <Tooltip id="test-1-tip" width={120}>
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(container.querySelector('.cmds-tooltip__box')).toHaveStyle(`width: 7.50rem`);
    });

    it('should always be visible if isActive is true', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" isActive={true}>
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`display: block`);
    });

    it('should never be visible when isActive is false and cssControlled is false', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" cssControlled={false} isActive={false}>
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        // expect(container.querySelector('.cmds-tooltip__inner').toHaveStyle('display: none'));
        fireEvent.mouseOver(container.querySelector('.cmds-tooltip__trigger'));
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle('display: none');
    });

    it('should output correct position (top left)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="top-left">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-left').length).toEqual(1);
    });

    it('should output correct position (bottom left)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="bottom-left">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-left').length).toEqual(1);
    });

    it('should output correct position (bottom right)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="bottom-right">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-right').length).toEqual(1);
    });

    it('should output correct position (top right)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="top-right">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-right').length).toEqual(1);
    });

    it('should output correct position (right middle)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="right-middle">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--right-middle').length).toEqual(1);
    });

    it('should output correct position (left middle)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="left-middle">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--left-middle').length).toEqual(1);
    });

    it('should output correct offset (top left)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="top-left" offset="2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-left').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle('left: 2px');
    });

    it('should output correct offset (bottom left)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="bottom-left" offset="2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-left').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`left: 2px`);
    });

    it('should output correct offset (bottom right)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="bottom-right" offset="2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-right').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`right: 2px`);
    });

    it('should output correct offset (top right)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="top-right" offset="2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-right').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`right: 2px`);
    });

    it('should output correct offset (left middle)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="left-middle" offset="5">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--left-middle').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`top: calc(50% + 5px)`)
    });

    it('should output correct offset (right middle)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="right-middle" offset="2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--right-middle').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`top: calc(50% + 2px)`);
    });

    it('should output correct arrow offset (top left)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="top-left" offsetArrow="5">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-left').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`left: 5px`);
    });

    it('should output correct arrow offset (bottom left)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="bottom-left" offsetArrow="6">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-left').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`left: 6px`);
    });

    it('should output correct arrow offset (bottom right)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="bottom-right" offsetArrow="2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-right').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`right: 2px`);
    });

    it('should output correct arrow offset (top right)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="top-right" offsetArrow="-2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-right').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`right: -2px`);
    });

    it('should output correct arrow offset (left middle)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="left-middle" offsetArrow="-2">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--left-middle').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`bottom: calc(50% - -2px)`);
    });

    it('should output correct arrow offset (right middle)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="right-middle" offsetArrow="-4">
                <p>Target</p>
                <span>Tooltip text</span>
            </Tooltip>
        );

        expect(container.querySelectorAll('.cmds-tooltip--right-middle').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`bottom: calc(50% - -4px)`);
    });
});

describe('Tooltip Slot', () => {
    it('should have the correct qa hook', () => {
        const {container} = render(
            <Tooltip id="test-1-tip"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<span>Tooltip text</span>}
            />
        );

        expect(container.querySelectorAll('.qa-tooltip-test-1-tip').length).toEqual(1);
    });

    it('should output correct custom width', () => {
        const {container} = render(
            <Tooltip id="test-1-tip" width={120}
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<span>Tooltip text</span>}
            />
        );

        expect(container.querySelector('.cmds-tooltip__box')).toHaveStyle(`width: 7.50rem`);
    });

    it('should always be visible if isActive is true', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" isActive={true}
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<span>Tooltip text</span>}
            />
        );

        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`display: block`);
    });

    it('should never be visible when isActive is false and cssControlled is false', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" cssControlled={false} isActive={false}
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<span>Tooltip text</span>}
            />
        );

        fireEvent.mouseOver(container.querySelector('.cmds-tooltip__trigger'));
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle('display: none');
    });

    it('should output correct position (top left)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="top-left"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<span>Tooltip text</span>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-left').length).toEqual(1);
    });

    it('should output correct offset (left middle)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="left-middle" offset="5"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<span>Tooltip text</span>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--left-middle').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`top: calc(50% + 5px)`)
    });

    it('should output correct arrow offset (right middle)', () => {
        const {container} = render(
            <Tooltip id="test-tooltip" position="right-middle" offsetArrow="-4"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<span>Tooltip text</span>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--right-middle').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`bottom: calc(50% - -4px)`);
    });
});

describe('Tooltip Popover', () => {
    it('should have the correct qa hook', () => {
        const {container} = render(
            <TooltipPopover id="test-1-tip">
                <div>Hey I’m just a little tooltip! 👋</div>
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.qa-tooltip-popover-test-1-tip').length).toEqual(1);
    });

    it('should output correct custom width', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" width={120}>
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelector('.cmds-tooltip-popover')).toHaveStyle(`width: 7.50rem`);
    });

    it('should output correct arrow position (top left)', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" arrowPosition="top-left">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.cmds-tooltip-popover--top-left').length).toEqual(1);
    });

    it('should output correct arrow position (bottom left)', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" arrowPosition="bottom-left">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.cmds-tooltip-popover--bottom-left').length).toEqual(1);
    });

    it('should output correct arrow position (bottom right)', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" arrowPosition="bottom-right">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.cmds-tooltip-popover--bottom-right').length).toEqual(1);
    });

    it('should output correct arrow position (top right)', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" arrowPosition="top-right">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.cmds-tooltip-popover--top-right').length).toEqual(1);
    });

    it('should output correct arrow position (right middle)', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" arrowPosition="right-middle">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.cmds-tooltip-popover--right-middle').length).toEqual(1);
    });

    it('should output correct arrow position (left middle)', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" arrowPosition="left-middle">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.cmds-tooltip-popover--left-middle').length).toEqual(1);
    });

    it('should output correct arrow offset (top left)', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" arrowPosition="top-left" offsetArrow="5">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.cmds-tooltip-popover--top-left').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip-popover__arrow')).toHaveStyle(`left: 5px`);
    });

    it('should output correct arrow offset (bottom left)', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" arrowPosition="bottom-left" offsetArrow="6">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.cmds-tooltip-popover--bottom-left').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip-popover__arrow')).toHaveStyle(`left: 6px`);
    });

    it('should output correct arrow offset (bottom right)', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" arrowPosition="bottom-right" offsetArrow="2">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.cmds-tooltip-popover--bottom-right').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip-popover__arrow')).toHaveStyle(`right: 2px`);
    });

    it('should output correct arrow offset (top right)', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" arrowPosition="top-right" offsetArrow="-2">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.cmds-tooltip-popover--top-right').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip-popover__arrow')).toHaveStyle(`right: -2px`);
    });

    it('should output correct arrow offset (left middle)', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" arrowPosition="left-middle" offsetArrow="-2">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.cmds-tooltip-popover--left-middle').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip-popover__arrow')).toHaveStyle(`bottom: calc(50% - -2px)`);
    });

    it('should output correct arrow offset (right middle)', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" arrowPosition="right-middle" offsetArrow="-4">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.cmds-tooltip-popover--right-middle').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip-popover__arrow')).toHaveStyle(`bottom: calc(50% - -4px)`);
    });
});