import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React, {useRef, useState} from 'react';

import {IconButton} from './IconButton';
import {CloseCircleIcon} from '@cmds/icon';

describe('IconButton component', () => {
    it('should render', () => {
        const {container} = render(
            <IconButton id="icon-button" appearance="none">
                <CloseCircleIcon size="32" />
            </IconButton>
        );

        expect(container).toBeTruthy();
    });

    it('should render `disabled` attribute when a `<button>` element', () => {
        const {container} = render(
            <IconButton id="button" disabled={true} appearance="none">
                <CloseCircleIcon size="32" />
            </IconButton>
        );

        expect(container.querySelector('button[disabled]')).toBeTruthy();
    });

    it('should render `href` attribute when a `<a>` element', () => {
        const {container} = render(
            <IconButton href="http://campaignmonitor.com" id="button" appearance="none">
                <CloseCircleIcon size="32" />
            </IconButton>
        );

        expect(container.querySelector('a').getAttribute('href')).toEqual('http://campaignmonitor.com');
    });

    it('should render `target` attribute and `href` must be provided', () => {
        const {container} = render(
            <IconButton href="http://campaignmonitor.com" id="button" target="_blank" appearance="none">
                <CloseCircleIcon size="32" />
            </IconButton>
        );

        expect(container.querySelector('a').getAttribute('href')).toEqual('http://campaignmonitor.com');
        expect(container.querySelector('a').getAttribute('target')).toEqual('_blank');
    });

    it('should render `disabled` attribute but no `href` attribute', () => {
        const {container} = render(
            <IconButton href="http://campaignmonitor.com" id="button" disabled={true} appearance="none">
                <CloseCircleIcon size="32" />
            </IconButton>
        );

        expect(container.querySelector('.is-disabled')).toBeTruthy();
    });

    it('should render `aria-label`', () => {
        const {container} = render(
            <IconButton id="button" iconTitle="close this" appearance="none">
                <CloseCircleIcon size="32" />
            </IconButton>
        );

        expect(container.querySelector('button').getAttribute('aria-label')).toEqual('close this');
    });

    it('should apply the qa hook', () => {
        const {container} = render(
            <IconButton className="qa-button-hook myclass" id="testymctest" appearance="none">
                <CloseCircleIcon size="32" />
            </IconButton>
        );

        expect(container.querySelector('.qa-button-testymctest')).toBeTruthy();
    });

    it('should accept React ref on Button and allow focus behaviour', () => {
        const ButtonComponent = () => {
            const focusRef = useRef(null);

            return (
                <div>
                    <IconButton id="yep" ref={focusRef} appearance="none">
                        <CloseCircleIcon size="32" />
                    </IconButton>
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
});
