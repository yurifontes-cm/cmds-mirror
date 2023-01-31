import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Modal.scss';
import FocusLock from 'react-focus-lock';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {CloseButton} from '@cmds/close-button';
import {Button} from '@cmds/button';

interface ActionObject {
    [key: string]: any;
}

interface Props {
    actions?: ActionObject[];
    autoFocusLock?: boolean;
    appearance?: 'modal' | 'takeover' | 'structured';
    ariaLabel?: string;
    children: React.ReactNode | React.ReactNode[];
    closeButton: boolean;
    footerText?: string;
    heading?: string;
    id?: string;
    isContentCenter?: boolean;
    isDismissibleOutside?: boolean;
    isFocusLockDisabled?: boolean;
    isHtmlBodyScrollable?: boolean;
    isResponsiveContentHeight?: boolean;
    onClose: () => void;
    onCloseExclusions?: string[];
    onOpen: () => void;
    scrollableContent?: boolean;
    size?: 'base' | 'large';
    width?: number;
    qaOverride?: string;
}

class Modal extends PureComponent<Props> {
    static propTypes = {
        /** Adds CMDS buttons in the footer, has access to all CMDS button props.  */
        actions: PropTypes.arrayOf(PropTypes.objectOf(PropTypes.oneOfType([PropTypes.func, PropTypes.string]))),
        /** Supplies an accessible label for the Modal. If not provided, the `heading` will be used. */
        ariaLabel: PropTypes.string,
        /** Specifies the appearance of the component. */
        appearance: PropTypes.oneOf(['modal', 'takeover', 'structured']),
        /* Allows us to override the autofocus behaviour, you can not turn on for scrollableContent */
        autoFocusLock: PropTypes.bool,
        /** Contents of the Modal. */
        children: PropTypes.node.isRequired,
        /** Turns on/off close button */
        closeButton: PropTypes.bool,
        /** Adds footer text. */
        footerText: PropTypes.string,
        /** Adds a modal heading. If not provided, no heading will appear. */
        heading: PropTypes.string,
        /** A unique identifier for the component. */
        id: PropTypes.string,
        /** Align the content center both vertically and horizontally. */
        isContentCenter: PropTypes.bool,
        /** Allows the Modal to be dismissed by clicking the area outside of it. */
        isDismissibleOutside: PropTypes.bool,
        /**
         * Signals if the focus lock is disabled.
         */
        isFocusLockDisabled: PropTypes.bool,
        /** Enables `body` content scrollable  */
        isHtmlBodyScrollable: PropTypes.bool,
        /** Enables maximum height for modal content in `structured` modals. */
        isResponsiveContentHeight: PropTypes.bool,
        /** A hook to fire when the close button is clicked. To be set in the parent component. */
        onClose: PropTypes.func.isRequired,
        /**
         * Any HTML elements specified here will not trigger the `onClose` function on keyboard Escape when they are in focus or active.
         */
        onCloseExclusions: PropTypes.arrayOf(PropTypes.string),
        /** Triggers when the modal is open */
        onOpen: PropTypes.func,
        /**
         * Specifies if the content of the Modal should be scrollable.
         */
        scrollableContent: PropTypes.bool,
        /** Adds the size of the modal. */
        size: PropTypes.oneOf(['base', 'large']),
        /**
         * Sets the width of the modal. Provide a pixel value (use an even number to prevent subpixel rendering).
         * If not provided, will be as wide as the content within.
         */
        width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
         */
        qaOverride: PropTypes.string,
    };

    static defaultProps = {
        appearance: 'modal',
        autoFocusLock: true,
        closeButton: true,
        isContentCenter: false,
        isResponsiveContentHeight: true,
        onClose: () => {},
        onOpen: () => {},
        scrollableContent: false,
        size: 'base',
    };

    componentDidMount() {
        const {
            isDismissibleOutside,
            isHtmlBodyScrollable,
            onOpen,
        } = this.props;

        const body = document.querySelector('body');

        if (body && !isHtmlBodyScrollable) {
            body.style.overflow = 'hidden';
        }

        document.addEventListener('keydown', this.escModal, false);

        onOpen();
    }

    componentWillUnmount() {
        // handle the null without `!`
        const body = document.querySelector('body');

        if (body) {
            body.style.overflow = 'visible';
        }

        document.removeEventListener('keydown', this.escModal, false);
    }

    escModal = (event: KeyboardEvent) => {
        const {onClose, onCloseExclusions} = this.props;

        event.stopPropagation();

        if (onCloseExclusions) {
            const isCurrentElementExcluded = onCloseExclusions.some((item) => {
                const currentElement = document.activeElement && document.activeElement.tagName.toLowerCase();

                return item === currentElement;
            });

            if (isCurrentElementExcluded) {
                return;
            }
        }

        if (!this.props.closeButton) {
            return;
        }

        if (event.key === 'Esc' || event.key === 'Escape') {
            onClose();
        }
    };

    handleClickOutside = (event: MouseEvent) => {
        const {onClose} = this.props;

        onClose();
    };

    render() {
        const {
            actions,
            ariaLabel,
            autoFocusLock,
            appearance,
            children,
            closeButton,
            footerText,
            heading,
            id,
            isContentCenter,
            isDismissibleOutside,
            isResponsiveContentHeight,
            onClose,
            onOpen,
            scrollableContent,
            size,
            width,
            isFocusLockDisabled,
            qaOverride,
            ...props
        } = this.props;

        const modalClassList = classNames({
            'cmds-modal': true,
            [`cmds-modal--appearance-${appearance}`]: true,
            [`qa-modal-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
            [`cmds-modal--size-${size}`]: size && true,
        });

        const modalInnerClassList = classNames({
            'cmds-modal__inner': true,
            'is-active': true,
        });

        const modalContentClassList = classNames({
            'cmds-modal__content': true,
            'is-center': isContentCenter,
            'is-max-height': isResponsiveContentHeight,
        });

        const modalStyle = {
            '--cmds-interface-modal-width': width && size !== 'large' ? width + 'px' : 'initial',
        };

        // display a warning message that having a `large` `size` will disable `width`
        if (width && size === 'large') {
            console.warn(
                'CMDS Warning: The `large` value for the `size` prop will override the `width` prop value so no need the `width` prop. Please remove it.'
            );
        }

        const isAutofocused = !scrollableContent && autoFocusLock;

        return (
            <FocusLock disabled={isFocusLockDisabled} autoFocus={isAutofocused}>
                <div className={modalClassList} style={modalStyle as React.CSSProperties}>
                    <div
                        {...props}
                        aria-label={ariaLabel || heading}
                        aria-modal="true"
                        className={modalInnerClassList}
                        role="dialog"
                    >
                        <ReactClickOutside id={`modal-${id}`} callback={isDismissibleOutside ? onClose : () => {}}>
                            <div className="cmds-modal__inner-padding">
                                {heading && (
                                    <header className="cmds-modal__header">
                                        <h1 className="cmds-modal__heading">{heading}</h1>
                                    </header>
                                )}

                                <div
                                    className={modalContentClassList}
                                    style={{
                                        overflowY: (scrollableContent || appearance === 'structured') ? 'auto' : 'initial',
                                    }}>
                                    {children}
                                </div>

                                {actions !== undefined && (
                                    <footer className="cmds-modal__footer">
                                        {actions.map((action, index) => {
                                            const {appearance: buttonAppearance, text, onClick, ...actionProps} = action;

                                            return (
                                                <span className="cmds-modal__action" key={index}>
                                                    <Button
                                                        {...actionProps}
                                                        appearance={buttonAppearance}
                                                        id={index === 0 ? `modal-button` : `modal-button-${id}-${index}`}
                                                        key={index}
                                                        onClick={onClick}>
                                                        {text}
                                                    </Button>
                                                </span>
                                            );
                                        })}
                                    </footer>
                                )}

                                {footerText && <p className="cmds-modal__footer-text">{footerText}</p>}

                                {closeButton && (
                                    <CloseButton className="cmds-modal__close" onClick={onClose} size="large" spacing="even" />
                                )}
                            </div>
                        </ReactClickOutside>
                    </div>
                </div>
            </FocusLock>
        );
    }
}

export {Modal};
