import React, {forwardRef, useContext, useEffect, useRef} from 'react';
import classNames from 'classnames';
import {ActiveDrinksPanelContext} from './DrinksMenu';
import {IconButton} from '@cmds/button';
import {BackIcon, CloseIcon} from '@cmds/icon';
import {focusTrap} from '@cm-utils/dom-focus';
import {TooltipPopover} from '@cmds/tooltip';
import './DrinksMenuPanel.scss';

interface ActivePanelProps {
    activePanelKey: string;
    isDrinksMenuOpen: boolean;
}

interface PanelProps {
    /**
     * Actions to supply to the panel. Will appear at the top right of the panel.
     */
    actions?: Array<{
        PanelIcon: React.ReactNode;
        controlsPanelKey: string;
        ariaLabel?: string;
        infotipText?: string;
    }>;
    /**
     * A unique identifier for the panel.
     */
    panelKey?: string;
    /**
     * Indicates the hierarchy of the panel in relation to other panels in the same menu.
     */
    type: 'primary' | 'secondary';
    /**
     * The contents of the panel.
     */
    children: React.ReactNode;
    /**
     * A heading that displays at the top of the panel.
     */
    heading: string;
    /**
     * Specifies the amount of horizontal spacing on the inside of the panel.
     */
    horizontalSpacing?: 'none' | 'medium';
    /**
     * Hook for when a change occurs in the component.
     */
    onPanelChange?: ({activePanelKey, isDrinksMenuOpen}: ActivePanelProps) => void;
}

const DrinksMenuPanel = forwardRef<HTMLDivElement, PanelProps>(
    (
        {
            actions,
            type,
            heading,
            children,
            panelKey,
            horizontalSpacing = 'medium',
            onPanelChange = () => {},
        }: PanelProps,
        ref
    ) => {
        const {activePanelKey, isPanelOpen, setPanelOpen, setActivePanelKey, id} = useContext(ActiveDrinksPanelContext);

        const isActive = panelKey === activePanelKey;

        const focusRef = useRef<HTMLDivElement>(null);

        const isActivePanel = (isPanelOpen && type === 'primary') || (isActive && type !== 'primary');

        useEffect(() => {
            onPanelChange({activePanelKey, isDrinksMenuOpen: isPanelOpen});
        }, [activePanelKey, isPanelOpen]);

        useEffect(() => {
            if (!isActivePanel) {
                (focusRef as any).current.querySelectorAll('a').forEach((anchor: any) => {
                    anchor.setAttribute('tabindex', '-1');
                });
            } else {
                (focusRef as any).current.querySelectorAll('a').forEach((anchor: any) => {
                    anchor.removeAttribute('tabindex');
                });
            }
        }, [isActivePanel]);

        const DrinksMenuCloseButton = () => (
            <IconButton
                appearance="simple"
                id="drinks-menu-close"
                onClick={() => {
                    setActivePanelKey('');
                    setPanelOpen(false);

                    // SELECT the trigger (probably should do this as a ref)
                    const triggerButton = document.querySelector(
                        '.js-drinks-menu button'
                    );

                    // FOCUS the trigger
                    if (triggerButton) {
                        (triggerButton as HTMLButtonElement).focus();
                    }
                }}
                iconTitle="Close panel"
            >
                <CloseIcon size="20" />
            </IconButton>

            // <button
            //     type="button"
            //     aria-label="Close panel"
            //     className="cmds-drinks-menu-panel__control-button qa-drinks-menu-close-button"
            //     onClick={() => {
            //         setActivePanelKey('');
            //         setPanelOpen(false);

            //         // SELECT the trigger (probably should do this as a ref)
            //         const triggerButton = document.querySelector(
            //             '.js-drinks-menu button'
            //         );

            //         // FOCUS the trigger
            //         if (triggerButton) {
            //             (triggerButton as HTMLButtonElement).focus();
            //         }
            //     }}>
            //     <CloseIcon size="20" />
            // </button>
        );

        // the fieldset technique will work but is potentially a bit clunky
        return (
            <div
                ref={ref}
                className={classNames({
                    'cmds-drinks-menu-panel': true,
                    [`cmds-drinks-menu-panel--horizontal-spacing-${horizontalSpacing}`]: horizontalSpacing,
                    [`cmds-drinks-menu-panel--${type}`]: type,
                    [`is-active`]: isActivePanel,
                    [`qa-drinks-menu-panel-${type}`]: type,
                    [`qa-drinks-menu-${id}-panel-${type}`]: id,
                })}>
                <form className="cmds-drinks-menu-panel__form">
                    <fieldset disabled={!((isPanelOpen && type === 'primary') || (isActive && type !== 'primary'))}>
                        <div
                            onKeyDown={(event) => {
                                if (isActivePanel) {
                                    focusTrap(focusRef.current, event, true);
                                }
                            }}
                            ref={focusRef}
                            tabIndex={(isPanelOpen && type === 'primary') || (isActive && type !== 'primary') ? 0 : -1}
                            className={classNames({
                                'cmds-drinks-menu-panel__inner': true,
                                'js-drinks-menu-panel-primary': type === 'primary',
                                [`js-drinks-menu-${id}-panel-${type}`]: id,
                                [`js-drinks-menu-panel-${panelKey}`]: panelKey,
                            })}>
                            <div className="cmds-drinks-menu-panel__header">
                                {type === 'secondary' && (
                                    <div className="cmds-drinks-menu-panel__back-button">
                                        <button
                                            aria-label="Go back"
                                            className="cmds-drinks-menu-panel__control-button qa-drinks-menu-back-button"
                                            onClick={() => {
                                                setActivePanelKey('');
                                            }}
                                            type="button">
                                            <BackIcon size="20" />
                                        </button>
                                    </div>
                                )}
                                <h2 className="cmds-typography-subtitle">{heading}</h2>
                                <div className="cmds-drinks-menu-panel__controls">
                                    {actions &&
                                        actions.map((action, index) => {
                                            /**
                                             * TODO: we'll probably need to do some layout fuckery here to ensure
                                             * this works okay with multiple of these buttons.
                                             * I'm defaulting these to what is used in Campaign creation until we
                                             * actually pass them in.
                                             */

                                            const {controlsPanelKey, PanelIcon, ariaLabel = 'control button', infotipText} = action;

                                            const showButton = (
                                                <button
                                                    key={index}
                                                    aria-label={ariaLabel}
                                                    type="button"
                                                    className={`cmds-drinks-menu-panel__control-button qa-drinks-menu-control-button-${index}`}
                                                    onClick={() => {
                                                        setActivePanelKey(controlsPanelKey);
                                                    }}>
                                                    {PanelIcon}
                                                </button>
                                            );

                                            const showButtonWithInfotip = (
                                                <div
                                                    key={index}
                                                    className="cmds-drinks-menu-panel__control-button-wrapper"
                                                >
                                                    {showButton}
                                                    <div className="cmds-drinks-menu-panel__control-button-infotip">
                                                        <TooltipPopover
                                                            id={`drinks-menu-panel-icon-${index}-tip`}
                                                            arrowPosition="top-center"
                                                            type="infotip"
                                                            textAlign="center"
                                                        >
                                                            {infotipText}
                                                        </TooltipPopover>
                                                    </div>
                                                </div>
                                            );

                                            return infotipText ? showButtonWithInfotip : showButton;
                                        })}

                                    <div className="cmds-drinks-menu-panel__close">
                                        <div className="cmds-drinks-menu-panel__close-button">
                                            <DrinksMenuCloseButton />
                                        </div>
                                        <div className="cmds-drinks-menu-panel__control-button-infotip">
                                            <TooltipPopover
                                                id={`drinks-menu-panel-icon-close-tip`}
                                                arrowPosition="top-center"
                                                offsetArrow={16}
                                                type="infotip"
                                                textAlign="center"
                                                width="auto"
                                            >
                                                Close
                                            </TooltipPopover>
                                        </div>
                                    </div>

                                </div>
                            </div>
                            <div className="cmds-drinks-menu-panel__contents">
                                <div className="cmds-drinks-menu-panel__contents-inner">{children}</div>
                            </div>
                        </div>
                    </fieldset>
                </form>
            </div>
        );
    }
);

export {DrinksMenuPanel};
