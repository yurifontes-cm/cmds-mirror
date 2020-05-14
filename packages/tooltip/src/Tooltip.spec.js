import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Tooltip} from './Tooltip';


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
