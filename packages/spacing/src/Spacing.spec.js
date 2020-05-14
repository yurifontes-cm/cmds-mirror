import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Spacing} from './Spacing';

describe('Spacing', () => {
    it('should render correctly', () => {
        const {container} = render(
            <Spacing>
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(container).toMatchSnapshot();
    });

    it('should render inside default size correctly when no props are used', () => {
        const {container} = render(
            <Spacing>
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );


        expect(container.querySelector('.cmds-spacing--inside-bottom-none')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-top-none')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-left-none')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-right-none')).toBeTruthy();
    });

    it('should render inside horizontal size correctly', () => {
        const {container} = render(
            <Spacing horizontal="small">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );


        expect(container.querySelector('.cmds-spacing--inside-left-small')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-right-small')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-top-none')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-bottom-none')).toBeTruthy();
    });

    it('should render inside vertical size correctly', () => {
        const {container} = render(
            <Spacing vertical="small">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(container.querySelector('.cmds-spacing--inside-top-small')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-left-none')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-bottom-small')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-right-none')).toBeTruthy();
    });

    it('should render outside size correctly', () => {
        const {container} = render(
            <Spacing below="x-large">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(container.querySelector('.cmds-spacing--outside-x-large')).toBeTruthy();
    });

    it('should render children class correctly', () => {
        const {container} = render(
            <Spacing between="medium">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(container.querySelector('.cmds-spacing--children-medium')).toBeTruthy();
    });

    it('should render inside size correctly', () => {
        const {container} = render(
            <Spacing inside="large">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(container.querySelector('.cmds-spacing--inside-top-large')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-left-large')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-bottom-large')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-right-large')).toBeTruthy();
    });

    it('should render children when passed in', () => {
        const {container} = render(
            <Spacing>
                <div>hello</div>
                <button className="cmds-button">button</button>
            </Spacing>
        );

        expect(container.querySelector('button')).toBeTruthy();
    });

    it('should not render a size we have not defined', () => {
        const {container} = render(<Spacing size="humungous-af">hello</Spacing>);

        expect(container.querySelector('.cmds-spacing--humungous-af-base')).toBeFalsy();
    });

    it('should not render a type we have not defined', () => {
        const {container} = render(<Spacing type="everywhere">hello</Spacing>);

        expect(container.querySelector('.cmds-spacing--inside-everywhere')).toBeFalsy();
    });

    it('should not render inside size with repeated name', () => {
        const {container} = render(
            <Spacing vertical="large" horizontal="large">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(container.querySelector('.cmds-spacing--inside-top-large')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-left-large')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-bottom-large')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-right-large')).toBeTruthy();
    });

    it('should override less specific sizes with more specific sizes', () => {
        const {container} = render(
            <Spacing vertical="large" horizontal="large" top="tiny">
                <div>hello</div>
                <div>goodbye</div>
            </Spacing>
        );

        expect(container.querySelector('.cmds-spacing--inside-top-tiny')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-left-large')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-bottom-large')).toBeTruthy();
        expect(container.querySelector('.cmds-spacing--inside-right-large')).toBeTruthy();
    });
});
