import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Tooltip} from './Tooltip';
import {TooltipPopover} from './TooltipPopover';
import {TooltipControlled} from './TooltipControlled';
import {IconButton} from '@cmds/button';
import {InfoIcon} from '@cmds/icon';

describe('Tooltip Slot', () => {
    it('should have the correct qa hook', () => {
        const {container} = render(
            <Tooltip id="test-1-tip" tooltipTriggerSlot={<p>Target</p>} tooltipSlot={<span>Tooltip text</span>} />
        );

        expect(container.querySelectorAll('.qa-tooltip-test-1-tip').length).toEqual(1);
    });

    it('should output correct custom width', () => {
        const {container} = render(
            <Tooltip
                id="test-1-tip"
                width="120px"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<span>Tooltip text</span>}
            />
        );

        expect(container.querySelector('.cmds-tooltip__box')).toHaveStyle(`width: 120px`);
    });

    it('should output automatic width', () => {
        const {container} = render(
            <Tooltip
                id="test-1-tip"
                width="auto"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<span>Tooltip text</span>}
            />
        );

        expect(container.querySelector('.cmds-tooltip__box')).toHaveStyle(`width: auto`);
        expect(container.querySelector('.cmds-tooltip.cmds-tooltip--nowrap')).toBeTruthy();
    });

    it('should always be visible if isActive is true', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                isActive={true}
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<span>Tooltip text</span>}
            />
        );

        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`display: block`);
    });

    it('should never be visible when isActive is false and isCssControlled is false', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                isCssControlled={false}
                isActive={false}
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<span>Tooltip text</span>}
            />
        );

        fireEvent.mouseOver(container.querySelector('.cmds-tooltip__trigger'));
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle('display: none');
    });

    it('should have tabIndex 0 by default if not active', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                tooltipTriggerSlot={<button>Target</button>}
                tooltipSlot={<span>Tooltip text</span>}
            />
        );

        expect(container.querySelector('.cmds-tooltip__trigger').getAttribute('tabIndex')).toEqual('0');
        expect(container.querySelector('.cmds-tooltip__trigger').getAttribute('tabIndex')).not.toEqual(null);
    });

    it('should not have tabIndex when isTriggerFocusableElement is true', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                tooltipTriggerSlot={<button>Target</button>}
                tooltipSlot={<span>Tooltip text</span>}
                isTriggerFocusableElement={true}
            />
        );

        expect(container.querySelector('.cmds-tooltip__trigger').getAttribute('tabIndex')).toEqual(null);
        expect(container.querySelector('.cmds-tooltip__trigger').getAttribute('tabIndex')).not.toEqual('0');
    });

    it('should output correct position (top left)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="top-left"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-left').length).toEqual(1);
    });

    it('should output correct position (bottom left)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="bottom-left"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-left').length).toEqual(1);
    });

    it('should output correct position (bottom right)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="bottom-right"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-right').length).toEqual(1);
    });

    it('should output correct position (top right)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="top-right"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-right').length).toEqual(1);
    });

    it('should output correct position (right middle)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="right-middle"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--right-middle').length).toEqual(1);
    });

    it('should output correct position (left middle)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="left-middle"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--left-middle').length).toEqual(1);
    });

    it('should output correct offset (top center)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="top-center"
                offset="2"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-center').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle('left: 2px');
    });

    it('should output correct offset (bottom center)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="bottom-center"
                offset="2"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-center').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle('left: 2px');
    });

    it('should output correct offset (top left)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="top-left"
                offset="2"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-left').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle('left: 2px');
    });

    it('should output correct offset (bottom left)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="bottom-left"
                offset="2"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-left').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`left: 2px`);
    });

    it('should output correct offset (bottom right)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="bottom-right"
                offset="2"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-right').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`right: 2px`);
    });

    it('should output correct offset (top right)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="top-right"
                offset="2"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-right').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`right: 2px`);
    });

    it('should output correct offset (left middle)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="left-middle"
                offset="5"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--left-middle').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`top: calc(50% + 5px)`);
    });

    it('should output correct offset (right middle)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="right-middle"
                offset="2"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--right-middle').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__inner')).toHaveStyle(`top: calc(50% + 2px)`);
    });

    it('should output correct arrow offset (top center)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="top-center"
                offsetArrow="5"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-center').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`left: 5px`);
    });

    it('should output correct arrow offset (bottom center)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="bottom-center"
                offsetArrow="5"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-center').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`left: 5px`);
    });

    it('should output correct arrow offset (top left)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="top-left"
                offsetArrow="5"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-left').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`left: 5px`);
    });

    it('should output correct arrow offset (bottom left)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="bottom-left"
                offsetArrow="6"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-left').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`left: 6px`);
    });

    it('should output correct arrow offset (bottom right)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="bottom-right"
                offsetArrow="2"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--bottom-right').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`right: 2px`);
    });

    it('should output correct arrow offset (top right)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="top-right"
                offsetArrow="-2"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--top-right').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`right: -2px`);
    });

    it('should output correct arrow offset (left middle)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="left-middle"
                offsetArrow="-2"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--left-middle').length).toEqual(1);
        expect(container.querySelector('.cmds-tooltip__arrow')).toHaveStyle(`bottom: calc(50% - -2px)`);
    });

    it('should output correct arrow offset (right middle)', () => {
        const {container} = render(
            <Tooltip
                id="test-tooltip"
                position="right-middle"
                offsetArrow="-4"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<div>Hey I’m just a little tooltip! 👋</div>}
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
            <TooltipPopover id="test-tooltip" width="120px">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelector('.cmds-tooltip-popover')).toHaveStyle(`width: 120px`);
    });

    it('should output automatic width', () => {
        const {container} = render(
            <TooltipPopover id="test-tooltip" width="auto">
                <span>Tooltip text</span>
            </TooltipPopover>
        );

        expect(container.querySelector('.cmds-tooltip-popover')).toHaveStyle(`width: auto`);
        expect(container.querySelector('.cmds-tooltip-popover.cmds-tooltip-popover--nowrap')).toBeTruthy();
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

describe('Tooltip Infotip', () => {
    it('should output correct appearance', () => {
        const {container} = render(
            <Tooltip
                id="test-1-tip"
                type="infotip"
                tooltipTriggerSlot={<p>Target</p>}
                tooltipSlot={<span>Tooltip text</span>}
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--infotip').length).toEqual(1);
    });
});

describe('TooltipPopover Infotip', () => {
    it('should output correct appearance', () => {
        const {container} = render(
            <TooltipPopover id="test-1-tip" type="infotip">
                Tooltip text
            </TooltipPopover>
        );

        expect(container.querySelectorAll('.cmds-tooltip-popover--infotip').length).toEqual(1);
    });
});

describe('Tooltip text alignment', () => {
    it('should render the text alignment center in tooltip', () => {
        const {container} = render(
            <Tooltip
                id="default-tip"
                textAlign="center"
                tooltipTriggerSlot={<strong>The Maine</strong>}
                tooltipSlot={
                    <span>
                        Hey I’m just a little tooltip! 👋 Nullam quis risus eget urna mollis ornare vel eu leo. Etiam
                        porta sem malesuada magna mollis euismod.
                    </span>
                }
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--text-align-center').length).toEqual(1);
    });

    it('should render the text alignment left in infotip', () => {
        const {container} = render(
            <Tooltip
                id="default-tip"
                textAlign="left"
                type="infotip"
                tooltipTriggerSlot={<strong>The Maine</strong>}
                tooltipSlot={
                    <span>
                        Hey I’m just a little tooltip! 👋 Nullam quis risus eget urna mollis ornare vel eu leo. Etiam
                        porta sem malesuada magna mollis euismod.
                    </span>
                }
            />
        );

        expect(container.querySelectorAll('.cmds-tooltip--text-align-left').length).toEqual(1);
    });
});

describe('Controlled Tooltip interactions', () => {
    it('should not render the tooltip on load', () => {
        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={<IconButton
                    id="tooltip-trigger"
                    iconTitle="Close this thing"
                >
                    <InfoIcon size="16" />
                </IconButton>}
            />
        );

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toBeFalsy();
    });

    it('should render the tooltip when button is clicked', () => {
        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={<IconButton
                    id="tooltip-trigger"
                    iconTitle="Close this thing"
                >
                    <InfoIcon size="16" />
                </IconButton>}
            />
        );

        fireEvent.click(container.querySelector('.cmds-icon-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toBeTruthy();

    });

    it('should close the opened tooltip when button is clicked', () => {
        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={<IconButton
                    id="tooltip-trigger"
                    iconTitle="Close this thing"
                >
                    <InfoIcon size="16" />
                </IconButton>}
            />
        );

        fireEvent.click(container.querySelector('.cmds-icon-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toBeTruthy();

        fireEvent.click(container.querySelector('.cmds-icon-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toBeFalsy();

    });

    it('should close the opened tooltip when external element is clicked', () => {
        const {container} = render(
            <div className="c-preview">
                <TooltipControlled
                    id="default"
                    tooltipSlot={<div>This is tooltip content</div>}
                    buttonSlot={<IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>}
                />
                <button className="c-preview-button">Test</button>
            </div>
        );

        fireEvent.click(container.querySelector('.cmds-icon-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toBeTruthy();

        // fireEvent.click(container.querySelector('.c-preview-button'));
        fireEvent.mouseDown(container.querySelector('.c-preview-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toBeFalsy();

    });
});
