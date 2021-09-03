import React, {PureComponent} from 'react';
import {DarkModeContext} from '@cmds/dark-mode-provider';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Dialog.scss';
import FocusLock from 'react-focus-lock';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {Button} from '@cmds/button';
import {TooltipPopover} from '@cmds/tooltip';
import {CloseIcon} from '@cmds/icon';

interface ActionObject {
    [key: string]: any;
}

interface DialogProps {
    actionSlot?: ActionObject[];
    appearance?: 'dialog' | 'takeover';
    ariaLabel: string;
    autoFocusLock?: boolean;
    contentSlot: React.ReactNode | React.ReactNode[];
    footerSlot?: React.ReactNode | React.ReactNode[];
    hasCloseButton: boolean;
    hasDividers?: boolean;
    headingSlot?: React.ReactNode | React.ReactNode[];
    id: string;
    isContentScrollable?: boolean;
    isDismissibleOutside?: boolean;
    isFullScreenHeight?: boolean;
    isFocusLockDisabled?: boolean;
    isHtmlBodyScrollable?: boolean;
    isScrollable?: boolean;
    maxHeight?: string;
    onClose: () => void;
    onOpen: () => void;
    width?: string;
    qaOverride?: string;
    version?: 'legacy' | 'current' | 'next';
}

class Dialog extends PureComponent<DialogProps> {
    static propTypes = {
        /**
         * Adds CMDS buttons at the bottom of the Dialog; has access to all CMDS button props.
         */
        actionSlot: PropTypes.arrayOf(PropTypes.objectOf(PropTypes.oneOfType([PropTypes.func, PropTypes.string]))),
        /**
         * Supplies an accessible label for the Dialog, which is usually the title.
         */
        ariaLabel: PropTypes.string.isRequired,
        /**
         * Specifies the appearance of the component.
         */
        appearance: PropTypes.oneOf(['dialog', 'takeover']),
        /**
         * Allows the default autofocus behaviour to be overridden.
         */
        autoFocusLock: PropTypes.bool,
        /**
         * Main content for the Dialog.
         */
        contentSlot: PropTypes.node.isRequired,
        /**
         * Custom footer slot for the Dialog. Will override `actionSlot`, so no styles (e.g. spacing) will be applied.
         */
        footerSlot: PropTypes.node,
        /**
         * Signals if the close button is present or not.
         */
        hasCloseButton: PropTypes.bool,
        /**
         * Signals if dividers are present between the dialog header and content, and the content and actions. If `footerSlot` is used, the divider will also appear above the footer, but the slot will remain flexible.
         */
        hasDividers: PropTypes.bool,
        /**
         * Heading slot for the Dialog. Should contain at least a heading element.
         */
        headingSlot: PropTypes.node,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Signals if the scrolling of the Dialog content is on or off. Can be turned off when popup items such as the [Typeahead](/#/components/typeahead) increase the contents of the Dialog.
         */
        isContentScrollable: PropTypes.bool,
        /**
         * Allows the Dialog to be dismissed by clicking the area outside of it.
         */
        isDismissibleOutside: PropTypes.bool,
        /**
         * Allows the height of the Dialog to be as tall as the viewport height. The height will remain the same even if content does not
         * fill the space.
         */
        isFullScreenHeight: PropTypes.bool,
        /**
         * Allows focus locking to be disabled.
         */
        isFocusLockDisabled: PropTypes.bool,
        /**
         * Enables the `body` content of the page to be scrollable.
         */
        isHtmlBodyScrollable: PropTypes.bool,
        /**
         * Enables the entire Dialog to be scrollable. May be desired if `isContentScrollable={false}` or if `hasDividers={false}`, or if
         * dialog has a large amount of content.
         */
        isScrollable: PropTypes.bool,
        /**
         * Allows the max-height of the Dialog to be overridden.
         */
        maxHeight: PropTypes.string,
        /**
         * A hook to fire when the close button is clicked. To be set in the parent component.
         */
        onClose: PropTypes.func.isRequired,
        /**
         * A function that is triggered when the Dialog is open.
         */
        onOpen: PropTypes.func,
        /**
         * Sets the desired width of the Dialog. If the viewport width is smaller than the specified width, it will scale down to fit.
         */
        width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
         */
        qaOverride: PropTypes.string,
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
    };

    static contextType = DarkModeContext;
    context!: React.ContextType<typeof DarkModeContext>;

    static defaultProps = {
        appearance: 'dialog',
        autoFocusLock: true,
        hasCloseButton: true,
        isContentScrollable: true,
        isScrollable: false,
        onClose: () => {},
        onOpen: () => {},
        version: 'current',
    };

    componentDidMount() {
        const {
            isHtmlBodyScrollable,
            onOpen,
        } = this.props;

        const body = document.querySelector('body');

        if (body && !isHtmlBodyScrollable) {
            body.style.overflow = 'hidden';
        }

        document.addEventListener('keydown', this.escDialog, false);

        onOpen();
    }

    componentWillUnmount() {

        const {
            isHtmlBodyScrollable,
        } = this.props;

        // handle the null without `!`
        const body = document.querySelector('body');

        if (body && !isHtmlBodyScrollable) {
            body.style.overflow = 'visible';
        }

        document.removeEventListener('keydown', this.escDialog, false);
    }

    escDialog = (event: KeyboardEvent) => {
        const {onClose} = this.props;

        event.stopPropagation();

        if (event.key === 'Esc' || event.key === 'Escape') {

            const {activeElement} = document;

            // prevent escape firing it is focused on an overflow menu
            if (activeElement?.classList.contains('js-overflow-menu-trigger')) {
                return;
            }

            // prevent escape firing if we're in an inline dialog
            if (activeElement?.id.includes('cmds-inline-dialog-trigger-button')) {
                return;
            }
            onClose();
        }
    };

    render() {
        const {
            actionSlot,
            ariaLabel,
            autoFocusLock,
            appearance,
            contentSlot,
            footerSlot,
            hasCloseButton,
            hasDividers,
            headingSlot,
            id,
            isContentScrollable,
            isDismissibleOutside,
            isFullScreenHeight,
            isScrollable,
            maxHeight,
            onClose,
            onOpen,
            width,
            isFocusLockDisabled,
            qaOverride,
            version,
            ...props
        } = this.props;

        const {theme} = this.context;

        const dialogClassList = classNames({
            'cmds-dialog': true,
            [`cmds-dialog--version-${version}`]: true,
            'cmds-dialog--has-dividers': hasDividers,
            'cmds-dialog--full-screen-height': isFullScreenHeight,
            'cmds-dialog--is-overflow-disabled': !isContentScrollable,
            'cmds-dialog--is-scrollable': isScrollable,
            [`cmds-dialog--appearance-${appearance}`]: true,
            [`qa-dialog-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
            [`cmds-dialog--theme-${theme}`]: theme,
        });

        const dialogStyle = {
            width: width ? `min(100%, ${width})` : 'initial',
        };

        const isAutofocused = autoFocusLock;

        const showFooterSlot = footerSlot || (footerSlot && actionSlot !== undefined);

        const displayFooter = (displayDividers: boolean | undefined) => {
            if (displayDividers) {
                return (
                    <footer className="cmds-dialog__footer cmds-dialog__footer--footerslot">
                        {footerSlot}
                    </footer>
                );
            }
            return footerSlot;
        }

        const showActionSlot = actionSlot !== undefined && !footerSlot;

        return (
            <FocusLock disabled={isFocusLockDisabled} autoFocus={isAutofocused}>
                <div className={dialogClassList}>
                    <div className="cmds-dialog__position">
                        <div
                            {...props}
                            aria-label={ariaLabel}
                            aria-modal="true"
                            id={`dialog-wrapper-${id}`}
                            className="cmds-dialog__inner-wrapper"
                            role="dialog"
                            style={dialogStyle}
                        >
                            <ReactClickOutside
                                id={`dialog-${id}`}
                                excludeIds={[`dialog-wrapper-${id}`]}
                                callback={isDismissibleOutside ? onClose : () => {
                                }}
                            >
                                <div className="cmds-dialog__inner" style={{maxHeight}}>
                                    {headingSlot && (
                                        <header className="cmds-dialog__header">
                                            {headingSlot}
                                        </header>
                                    )}
                                    <div className="cmds-dialog__content">
                                        {contentSlot}
                                    </div>
                                    {showFooterSlot && displayFooter(hasDividers)}
                                    {showActionSlot && (
                                        <footer className="cmds-dialog__footer">
                                            {actionSlot && actionSlot.map((action, index) => {
                                                const {appearance: buttonAppearance, text, onClick, ...actionProps} = action;

                                                return (
                                                    <span className="cmds-dialog__action" key={index}>
                                                        <Button
                                                            {...actionProps}
                                                            appearance={buttonAppearance}
                                                            id={`dialog-button-${id}-${index}`}
                                                            key={index}
                                                            onClick={onClick}>
                                                            {text}
                                                        </Button>
                                                    </span>
                                                );
                                            })}
                                        </footer>
                                    )}
                                    {hasCloseButton && (
                                        <div className="cmds-dialog-header__actions">
                                            <button
                                                className={classNames({
                                                'cmds-dialog__close-button': true,
                                                [`qa-dialog-${id}-close-button`]: true,
                                            })} type="button" onClick={onClose}>
                                                <CloseIcon size="base" />
                                            </button>
                                            <div className="cmds-dialog__close-popover">
                                                <TooltipPopover
                                                    id={`dialog-close-${id}`}
                                                    arrowPosition="top-right"
                                                    type="infotip"
                                                    width="auto"
                                                >
                                                    Close
                                                </TooltipPopover>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </ReactClickOutside>
                        </div>
                    </div>
                </div>
            </FocusLock>
        );
    }
};

export {Dialog};
