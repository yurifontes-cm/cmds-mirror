import React, {useRef, forwardRef} from 'react';
import classNames from 'classnames';
import {IconButton} from '@cmds/button';
import {CloseIcon} from '@cmds/icon';
import {focusTrap} from '@cm-utils/dom-focus';
import './SimpleDrinksMenu.scss';

export interface SimpleDrinksMenuProps {
    /**
     * Boolean controls whether or not the panel is open.
     */
    isOpen: boolean;
    /**
     * Function to trigger on any close event.
     */
    onClose: () => void;
    /**
     * Contents of the panel.
     */
    children: React.ReactNode;
    /**
     * Sets the size of the panel.
     */
    size?: 'small' | 'medium' | 'large' | 'half';
    /**
     * Unique identifier for drinks menu.
     */
    id: string;
    /**
     * A heading that displays at the top of the panel.
     */
    heading: React.ReactNode;
    /**
     * Determines the interaction behavior of the panel.
     * - 'default': Modal behavior with overlay, blocks interaction with page content
     * - 'persistent': Non-modal behavior, no overlay, allows interaction with page content
     */
    type?: 'default' | 'persistent';
    /**
     * Optional submit event for the form wrapping the panel.
     */
    onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
}

const SimpleDrinksMenu = forwardRef<HTMLDivElement, SimpleDrinksMenuProps>(
    ({isOpen, onClose, onSubmit, children, size, id, heading, type = 'default'}: SimpleDrinksMenuProps, ref) => {
        const focusRef = useRef<HTMLDivElement>(null);

        return (
            <div
                className={classNames({
                    'cmds-simple-drinks-menu': true,
                    [`cmds-simple-drinks-menu--${size}`]: true,
                    'js-simple-drinks-menu': true,
                    [`qa-simple-drinks-menu-${id}`]: id,
                    [`js-simple-drinks-menu-${id}`]: id,
                    'is-open': isOpen,
                })}>
                {type === 'default' && <div className="cmds-simple-drinks-menu-overlay" onClick={onClose} />}
                <div
                    className={classNames({
                        'cmds-simple-drinks-menu-panel': true,
                        [`cmds-simple-drinks-menu-panel--horizontal-spacing-medium`]: true,
                        [`cmds-simple-drinks-menu-panel--primary`]: true,
                        [`is-active`]: isOpen,
                        [`qa-simple-drinks-menu-panel-primary`]: true,
                        [`qa-simple-drinks-menu-${id}-panel-primary`]: id,
                        [`qa-simple-drinks-menu-is-active`]: isOpen,
                    })}>
                    <form
                        onSubmit={(event) => {
                            if (onSubmit === undefined) {
                                return;
                            }
                            onSubmit(event);
                        }}
                        className="cmds-drinks-menu-panel__form"
                        id={`simple-drinks-menu-form-${id}`}>
                        <fieldset disabled={!isOpen}>
                            <div
                                onKeyDown={(event) => {
                                    if (isOpen) {
                                        focusTrap(focusRef.current, event, true);
                                    }
                                }}
                                ref={focusRef}
                                tabIndex={isOpen ? 0 : -1}
                                className={classNames({
                                    'cmds-simple-drinks-menu-panel__inner': true,
                                    'js-simple-drinks-menu-panel-primary': true,
                                    [`js-simple-drinks-menu-${id}-panel-primary`]: id,
                                    [`js-drinks-menu-panel-one`]: true,
                                })}>
                                <div className="cmds-simple-drinks-menu-panel__header">
                                    <h2 className="cmds-typography-subtitle">{heading}</h2>
                                    <div className="cmds-simple-drinks-menu-panel__controls">
                                        <div className="cmds-simple-drinks-menu-panel__close">
                                            <div className="cmds-simple-drinks-menu-panel__close-button">
                                                <IconButton
                                                    appearance="simple"
                                                    id="simple-drinks-menu-close"
                                                    onClick={onClose}
                                                    iconTitle="Close panel">
                                                    <CloseIcon size="20" />
                                                </IconButton>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="cmds-simple-drinks-menu-panel__contents" ref={ref}>
                                    <div className="cmds-simple-drinks-menu-panel__contents-inner">{children}</div>
                                </div>
                            </div>
                        </fieldset>
                    </form>
                </div>
            </div>
        );
    }
);

export {SimpleDrinksMenu};
