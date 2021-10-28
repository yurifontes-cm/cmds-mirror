import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React, {useRef, useState} from 'react';
import {ExtendedButton} from '.';
import {MemoryRouter} from 'react-router';
import {AddIcon} from '@cmds/icon';

describe('ExtendedButton component', () => {
    it('should render', () => {
        const {container} = render(
            <ExtendedButton id="test" componentType="button">
                Test
            </ExtendedButton>
        );

        expect(container).toBeTruthy();
    });

    it('should render `disabled` attribute when a `<button>` element', () => {
        const {container} = render(
            <ExtendedButton componentType="button" id="button" disabled={true}>
                Test
            </ExtendedButton>
        );

        expect(container.querySelector('button[disabled]')).toBeTruthy();
    });

    it('should render `href` attribute when a `<a>` element', () => {
        const {container} = render(
            <ExtendedButton componentType="external-link" href="http://campaignmonitor.com" id="button">
                Test
            </ExtendedButton>
        );

        expect(container.querySelector('a').getAttribute('href')).toEqual('http://campaignmonitor.com');
    });

    it('should render `href` attribute when a react router element', () => {
        const {container} = render(
            <MemoryRouter>
                <ExtendedButton componentType="internal-link" href="/test" id="button">
                    Test
                </ExtendedButton>
            </MemoryRouter>
        );

        expect(container.querySelector('a').getAttribute('href')).toEqual('/test');
    });

    it('should render `target` attribute and `href` must be provided', () => {
        const {container} = render(
            <ExtendedButton componentType="external-link" href="http://campaignmonitor.com" id="button" target="_blank">
                Test
            </ExtendedButton>
        );

        expect(container.querySelector('a').getAttribute('href')).toEqual('http://campaignmonitor.com');
        expect(container.querySelector('a').getAttribute('target')).toEqual('_blank');
    });

    it('should render `disabled` class when disabled is true', () => {
        const {container} = render(
            <ExtendedButton componentType="external-link" href="http://campaignmonitor.com" id="button" disabled={true}>
                Test
            </ExtendedButton>
        );

        expect(container.querySelector('.is-disabled')).toBeTruthy();
    });

    it('should render `aria-label`', () => {
        const {container} = render(
            <ExtendedButton componentType="button" id="button" isIconOnly={true} ariaLabel="close this">
                <AddIcon size="16" />
            </ExtendedButton>
        );

        expect(container.querySelector('button').getAttribute('aria-label')).toEqual('close this');
    });

    it('should accept React ref on Button and allow focus behaviour', () => {
        const ButtonComponent = () => {
            const focusRef = useRef(null);

            return (
                <div>
                    <ExtendedButton componentType="button" id="yep" ref={focusRef}>
                        Test
                    </ExtendedButton>
                    <button
                        className="qa-focuser"
                        type="button"
                        onClick={() => {
                            focusRef.current.focus();
                        }}>
                        Focus
                    </button>
                </div>
            );
        };

        const {container} = render(<ButtonComponent />);

        fireEvent.click(container.querySelector('.qa-focuser'));

        expect(document.activeElement).toEqual(document.querySelector('.qa-button-yep'));
    });

    it('should accept React ref on Button link and allow focus behaviour', () => {
        const ButtonComponent = () => {
            const focusRef = useRef(null);

            return (
                <div>
                    <ExtendedButton
                        componentType="external-link"
                        id="yep"
                        href="www.campaignmonitor.com"
                        ref={focusRef}>
                        Test
                    </ExtendedButton>
                    <button
                        className="qa-focuser"
                        type="button"
                        onClick={() => {
                            focusRef.current.focus();
                        }}>
                        Focus
                    </button>
                </div>
            );
        };

        const {container} = render(<ButtonComponent />);

        fireEvent.click(container.querySelector('.qa-focuser'));

        expect(document.activeElement).toEqual(document.querySelector('.qa-button-yep'));
    });

    it('should accept React ref on Button react router link and allow focus behaviour', () => {
        const ButtonComponent = () => {
            const focusRef = useRef(null);

            return (
                <MemoryRouter>
                    <ExtendedButton
                        componentType="internal-link"
                        id="yep"
                        href="www.campaignmonitor.com"
                        ref={focusRef}>
                        Test
                    </ExtendedButton>
                    <button
                        className="qa-focuser"
                        type="button"
                        onClick={() => {
                            focusRef.current.focus();
                        }}>
                        Focus
                    </button>
                </MemoryRouter>
            );
        };

        const {container} = render(<ButtonComponent />);

        fireEvent.click(container.querySelector('.qa-focuser'));

        expect(document.activeElement).toEqual(document.querySelector('.qa-button-yep'));
    });

    it('should render Spinner and be disabled if `isLoading`', () => {
        const {container} = render(
            <ExtendedButton componentType="button" id="button" isLoading={true}>
                Button
            </ExtendedButton>
        );

        expect(container.querySelector('.cmds-spinner')).toBeTruthy();
        expect(container.querySelector('.is-disabled')).toBeTruthy();
        expect(container.querySelector('button[disabled]')).toBeTruthy();
    });

    it('should render `cmds-button--secondary` class', () => {
        const {container} = render(
            <ExtendedButton componentType="button" appearance="secondary" id="button">
                Button
            </ExtendedButton>
        );

        expect(container.querySelector('.cmds-button--secondary')).toBeTruthy();
    });

    it('should render `cmds-button--outline` class', () => {
        const {container} = render(
            <ExtendedButton componentType="button" appearance="outline" id="button">
                Button
            </ExtendedButton>
        );

        expect(container.querySelector('.cmds-button--outline')).toBeTruthy();
    });

    it('should render `cmds-button--text` class', () => {
        const {container} = render(
            <ExtendedButton componentType="button" appearance="text" id="button">
                Button
            </ExtendedButton>
        );

        expect(container.querySelector('.cmds-button--text')).toBeTruthy();
    });

    it('should accept the link appearance', () => {
        const {container} = render(
            <ExtendedButton componentType="button" appearance="link" id="button">
                Button
            </ExtendedButton>
        );

        expect(container.querySelector('.cmds-button--link')).toBeTruthy();
    });

    it('should accept the link-secondary appearance', () => {
        const {container} = render(
            <ExtendedButton componentType="button" appearance="link-secondary" id="button">
                Button
            </ExtendedButton>
        );

        expect(container.querySelector('.cmds-button--link-secondary')).toBeTruthy();
    });

    it('should accept the link-destructive appearance', () => {
        const {container} = render(
            <ExtendedButton componentType="button" appearance="link-destructive" id="button">
                Button
            </ExtendedButton>
        );

        expect(container.querySelector('.cmds-button--link-destructive')).toBeTruthy();
    });

    it('should render `cmds-button--none` class', () => {
        const {container} = render(
            <ExtendedButton componentType="button" isIconOnly={true} id="button">
                Button
            </ExtendedButton>
        );

        expect(container.querySelector('.cmds-button--none')).toBeTruthy();
    });

    it('should render `cmds-button--full` class', () => {
        const {container} = render(
            <ExtendedButton componentType="button" id="button" size="full">
                Button
            </ExtendedButton>
        );

        expect(container.querySelector('.cmds-button--full')).toBeTruthy();
    });

    it('should apply the qa hook', () => {
        const {container} = render(
            <ExtendedButton
                componentType="button"
                appearance="danger"
                className="qa-button-hook myclass"
                id="testymctest">
                Hello Button
            </ExtendedButton>
        );

        expect(container.querySelector('.qa-button-testymctest')).toBeTruthy();
    });

    it('should render children when passed in', () => {
        const {container} = render(
            <ExtendedButton componentType="button" id="button">
                Hello Button
                <AddIcon />
            </ExtendedButton>
        );

        expect(container.textContent).toContain('Hello Button');
    });

    it('should render link class and `disabled` attribute', () => {
        const {container} = render(
            <ExtendedButton componentType="button" appearance="link" id="button" disabled={true}>
                Hello Button
            </ExtendedButton>
        );

        expect(container.querySelector('.cmds-button[disabled]')).toBeTruthy();

        expect(container.querySelector('.cmds-button--link')).toBeTruthy();
    });

    it('should render role if provided to external link', () => {
        const {container} = render(
            <ExtendedButton componentType="external-link" appearance="link" id="link" role="button">
                Hello Button
            </ExtendedButton>
        );

        expect(container.querySelector('a').getAttribute('role')).toEqual('button');
    });

    it('should not render role if not provided to external link', () => {
        const {container} = render(
            <ExtendedButton componentType="external-link" appearance="link" id="link">
                Hello Button
            </ExtendedButton>
        );

        expect(container.querySelector('a').getAttribute('role')).toBeFalsy();
    });
});
