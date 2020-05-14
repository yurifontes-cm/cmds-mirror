import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

import {Button} from './Button';
import {AddIcon} from '@cmds/icon';

/** TESTS
 * it should accept children
 * it should accept size small
 * it should accept size large
 * it should accept icon only
 * it should render a link if it has an href
 * it should have a qa hook based on its id
 * it should render disabled
 *
 *
 */

describe('Button component', () => {
    it('should render', () => {
        const {container} = render(<Button id="button">Button</Button>);

        expect(container).toBeTruthy();
    });

    it('should render its defaults', () => {
        const {container} = render(<Button id="button">Button</Button>);

        const {container: containerLink} = render(
            <Button
                href="#"
                id="button"
            >
                Button link
            </Button>
        );

        expect(container.querySelector('.cmds-button--primary')).toBeTruthy();
        expect(containerLink.querySelector('.is-disabled')).toBeFalsy();
        expect(container.querySelector('.cmds-button--icon-only')).toBeFalsy();
    });

    it('should render `cmds-button--primary` class', () => {
        const {container} = render(
            <Button appearance="primary"
                id="button"
            >
                Button
            </Button>
        );

        expect(container.querySelector('.cmds-button--primary')).toBeTruthy();
    });

    it('should render Spinner and be disabled if `isLoading`', () => {
        const {container} = render(
            <Button id="button"
                isLoading={true}
            >
                Button
            </Button>);

        expect(container.querySelector('.cmds-spinner')).toBeTruthy();
        expect(container.querySelector('.is-disabled')).toBeTruthy();
        expect(container.querySelector('button[disabled]')).toBeTruthy();
    });

    it('should render `cmds-button--secondary` class', () => {
        const {container} = render(
            <Button appearance="secondary"
                id="button"
            >
                Button
            </Button>
        );

        expect(container.querySelector('.cmds-button--secondary')).toBeTruthy();
    });

    it('should render `cmds-button--danger` class', () => {
        const {container} = render(
            <Button appearance="danger"
                id="button"
            >
                Button
            </Button>
        );

        expect(container.querySelector('.cmds-button--danger')).toBeTruthy();
    });

    it('should accept the link appearance', () => {
        const {container} = render(
            <Button appearance="link"
                id="button"
            >
                Button
            </Button>
        );

        expect(container.querySelector('.cmds-button--link')).toBeTruthy();
    });

    it('should accept the link-secondary appearance', () => {
        const {container} = render(
            <Button appearance="link-secondary"
                id="button"
            >
                Button
            </Button>
        );

        expect(container.querySelector('.cmds-button--link-secondary')).toBeTruthy();
    });

    it('should render `cmds-button--none` class', () => {
        const {container} = render(
            <Button isIconOnly={true}
                id="button"
            >
                Button
            </Button>
        );

        expect(container.querySelector('.cmds-button--none')).toBeTruthy();
    });

    it('should render `cmds-button--full` class', () => {
        const {container} = render(
            <Button id="button"
                size="full"
            >
                Button
            </Button>
        );

        expect(container.querySelector('.cmds-button--full')).toBeTruthy();
    });


    it('should render `disabled` attribute when a `<button>` element', () => {
        const {container} = render(
            <Button id="button"
                disabled={true}
            >
                Button
            </Button>
        );

        expect(container.querySelector('button[disabled]')).toBeTruthy();
    });

    it('should render `href` attribute when a `<button>` element', () => {
        const {container} = render(
            <Button
                href="http://campaignmonitor.com"
                id="button"
            >
                Button
            </Button>
        );

        expect(container.querySelector('a').getAttribute('href')).toEqual('http://campaignmonitor.com');
    });

    it('should render `target` attribute and `href` must be provided', () => {
        const {container} = render(
            <Button href="http://campaignmonitor.com"
                id="button"
                target="_blank">
                Hello Button
            </Button>
        );

        expect(container.querySelector('a').getAttribute('href')).toEqual('http://campaignmonitor.com');
        expect(container.querySelector('a').getAttribute('target')).toEqual('_blank');
    });

    it('should render `disabled` attribute but no `href` attribute', () => {
        const {container} = render(
            <Button href="http://campaignmonitor.com"
                id="button"
                disabled={true}>
                Hello Button
            </Button>
        );

        expect(container.querySelector('.is-disabled')).toBeTruthy();
    });

    it('should apply the qa hook', () => {
        const {container} = render(
            <Button appearance="danger"
                className="qa-button-hook myclass"
                id="testymctest">
                Hello Button
            </Button>
        );

        expect(container.querySelector('.qa-button-testymctest')).toBeTruthy();
    });

    it('should render children when passed in', () => {
        const {container} = render(
            <Button id="button">
                Hello Button
                <AddIcon />
            </Button>
        );

        expect(container.textContent).toContain('Hello Button');
    });

    it('should render link class and `disabled` attribute', () => {
        const {container} = render(
            <Button appearance="link"
                id="button"
                disabled={true}>
                Hello Button
            </Button>
        );

        expect(container.querySelector('.cmds-button[disabled]')).toBeTruthy();

        expect(container.querySelector('.cmds-button--link')).toBeTruthy();

    });
});
