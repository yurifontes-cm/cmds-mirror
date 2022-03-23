import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import React from 'react';
import {TooltipControlled} from './TooltipControlled';
import {IconButton} from '@cmds/button';
import {InfoIcon} from '@cmds/icon';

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

        fireEvent.mouseDown(container.querySelector('.c-preview-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toBeFalsy();

    });
});

describe('Controlled Tooltip positions', () => {
    it('should render the tooltip in the correct upwards position by default', () => {
        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
            />
        );

        act(() => {
            fireEvent.click(container.querySelector('.cmds-icon-button'));
            expect(container.querySelector('.cmds-tooltip-controlled--is-below')).toBeFalsy();
        });

        expect(container.querySelector('.cmds-tooltip-controlled--position-top-center')).toBeTruthy();

    });

    it('should render the tooltip in the correct bottom-center position', () => {
        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                position="bottom-center"
            />
        );

        fireEvent.click(container.querySelector('.cmds-icon-button'));

        expect(container.querySelector('.cmds-tooltip-controlled--position-bottom-center')).toBeTruthy();
        expect(container.querySelector('.cmds-tooltip-controlled--is-above')).toBeFalsy();
        expect(container.querySelector('.cmds-tooltip-controlled--is-below')).toBeTruthy();

    });

    it('should render correct tooltip arrow on the TooltipPopover (top-center)', () => {

        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                position="top-center"
            />
        );

        act(() => {
            fireEvent.click(container.querySelector('.cmds-icon-button'));

            expect(container.querySelector('.cmds-tooltip-controlled--position-top-center')).toBeTruthy();
            expect(container.querySelector('.cmds-tooltip-popover--bottom-center')).toBeInTheDocument;
        });

    });

    it('should render correct tooltip arrow on the TooltipPopover (bottom-center)', () => {

        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                position="bottom-center"
            />
        );

        act(() => {
            fireEvent.click(container.querySelector('.cmds-icon-button'));

            expect(container.querySelector('.cmds-tooltip-controlled--position-bottom-center')).toBeTruthy();
            expect(container.querySelector('.cmds-tooltip-popover--top-center')).toBeInTheDocument;
        });

    });

    it('should render correct tooltip arrow on the TooltipPopover (right-middle)', () => {

        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                position="right-middle"
            />
        );

        act(() => {
            fireEvent.click(container.querySelector('.cmds-icon-button'));

            expect(container.querySelector('.cmds-tooltip-controlled--position-right-middle')).toBeTruthy();
            expect(container.querySelector('.cmds-tooltip-popover--left-middle')).toBeInTheDocument;
        });

    });

    it('should render correct tooltip arrow on the TooltipPopover (left-middle)', () => {

        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                position="left-middle"
            />
        );

        act(() => {
            fireEvent.click(container.querySelector('.cmds-icon-button'));

            expect(container.querySelector('.cmds-tooltip-controlled--position-left-middle')).toBeTruthy();
            expect(container.querySelector('.cmds-tooltip-popover--right-middle')).toBeInTheDocument;
        });

    });

    it('should render correct tooltip arrow on the TooltipPopover (top-left)', () => {

        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                position="top-left"
            />
        );

        act(() => {
            fireEvent.click(container.querySelector('.cmds-icon-button'));

            expect(container.querySelector('.cmds-tooltip-controlled--position-top-left')).toBeTruthy();
            expect(container.querySelector('.cmds-tooltip-popover--bottom-right')).toBeInTheDocument;
        });

    });

    it('should render correct tooltip arrow on the TooltipPopover (top-right)', () => {

        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                position="top-right"
            />
        );

        act(() => {
            fireEvent.click(container.querySelector('.cmds-icon-button'));

            expect(container.querySelector('.cmds-tooltip-controlled--position-top-right')).toBeTruthy();
            expect(container.querySelector('.cmds-tooltip-popover--bottom-left')).toBeInTheDocument;
        });

    });

    it('should render correct tooltip arrow on the TooltipPopover (bottom-left)', () => {

        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                position="bottom-left"
            />
        );

        act(() => {
            fireEvent.click(container.querySelector('.cmds-icon-button'));

            expect(container.querySelector('.cmds-tooltip-controlled--position-bottom-left')).toBeTruthy();
            expect(container.querySelector('.cmds-tooltip-popover--top-right')).toBeInTheDocument;
        });

    });

    it('should render correct tooltip arrow on the TooltipPopover (bottom-right)', () => {

        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                position="bottom-right"
            />
        );

        act(() => {
            fireEvent.click(container.querySelector('.cmds-icon-button'));

            expect(container.querySelector('.cmds-tooltip-controlled--position-bottom-right')).toBeTruthy();
            expect(container.querySelector('.cmds-tooltip-popover--top-left')).toBeInTheDocument;
        });

    });
});

describe('Controlled Tooltip offsets', () => {
    it('should output correct offset (top center)', () => {
        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                offset={2}
                position="top-center"
            />
        );

        fireEvent.click(container.querySelector('.cmds-icon-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toHaveStyle('left: 2px');
    });

    it('should output correct offset (bottom center)', () => {
        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                offset={2}
                position="bottom-center"
            />
        );

        fireEvent.click(container.querySelector('.cmds-icon-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toHaveStyle('left: 2px');
    });

    it('should output correct offset (top left)', () => {
        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                offset={2}
                position="top-left"
            />
        );

        fireEvent.click(container.querySelector('.cmds-icon-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toHaveStyle('right: 2px');
    });

    it('should output correct offset (bottom left)', () => {
        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                offset={2}
                position="bottom-left"
            />
        );

        fireEvent.click(container.querySelector('.cmds-icon-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toHaveStyle('right: 2px');
    });

    it('should output correct offset (bottom right)', () => {
        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                offset={2}
                position="bottom-right"
            />
        );

        fireEvent.click(container.querySelector('.cmds-icon-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toHaveStyle('left: 2px');
    });

    it('should output correct offset (top right)', () => {
        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                offset={2}
                position="top-right"
            />
        );

        fireEvent.click(container.querySelector('.cmds-icon-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toHaveStyle('left: 2px');
    });

    it('should output correct offset (left middle)', () => {
        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                offset={5}
                position="left-middle"
            />
        );

        fireEvent.click(container.querySelector('.cmds-icon-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toHaveStyle('top: calc(50% + 5px)');
    });

    it('should output correct offset (right middle)', () => {
        const {container} = render(
            <TooltipControlled
                id="default"
                tooltipSlot={<div>This is tooltip content</div>}
                buttonSlot={
                    <IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>
                }
                offset={5}
                position="right-middle"
            />
        );

        fireEvent.click(container.querySelector('.cmds-icon-button'));

        expect(container.querySelector('.cmds-tooltip-controlled__popover')).toHaveStyle('top: calc(50% + 5px)');
    });
});