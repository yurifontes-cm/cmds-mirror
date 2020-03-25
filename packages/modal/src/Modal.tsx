import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Modal.scss';
import FocusLock from 'react-focus-lock';
import {ReactClickOutside} from '@cm-utils/react-click-outside';

import {Button} from '@cmds/button';

// eslint-disable-next-line max-len
const closeSVGPath =
    // eslint-disable-next-line max-len
    'M12 10.586L6.707 5.293a1 1 0 0 0-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 0 0 1.414 1.414L12 13.414l5.293 5.293a1 1 0 0 0 1.414-1.414L13.414 12l5.293-5.293a1 1 0 1 0-1.414-1.414L12 10.586z';

interface ActionObject {
    [key: string]: any;
}

interface Props {
    actions?: ActionObject[];
    autoFocusLock?: boolean;
    appearance?: 'modal' | 'takeover';
    ariaLabel?: string;
    children: React.ReactNode | React.ReactNode[];
    closeButton: boolean;
    footerText?: string;
    heading?: string;
    height?: number;
    id?: string;
    isContentCenter?: boolean;
    isDismissibleOutside?: boolean;
    isFocusLockDisabled?: boolean;
    isHtmlBodyScrollable?: boolean;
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
        /** Adds button or text in the footer with its func. */
        actions: PropTypes.arrayOf(PropTypes.objectOf(PropTypes.oneOfType([PropTypes.func, PropTypes.string]))),
        /** Adds the aria-label. By default, the title will be added if not provided. */
        ariaLabel: PropTypes.string,
        /** Show as modal or takeover */
        appearance: PropTypes.string,
        /* Allows us to override the autofocus behaviour, you can not turn on for scrollableContent */
        autoFocusLock: PropTypes.bool,
        /** Child elements. */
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
        /** Enables `body` content scrollable  */
        isHtmlBodyScrollable: PropTypes.bool,
        /** A hook to fire when the close button is clicked. To be set in the parent component. */
        onClose: PropTypes.func.isRequired,
        /** Any HTML elements specified here will not trigger the `onClose` function on keyboard Escape when they are in focus or active. */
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
        // const modalOuter = document.querySelector<HTMLDivElement>('.cmds-modal');
        // const modalInner = document.querySelector<HTMLDivElement>('.cmds-modal__inner');

        if (body && !isHtmlBodyScrollable) {
            body.style.overflow = 'hidden';
        }

        // if (modalOuter && modalInner && isDismissibleOutside) {
        //     modalOuter.addEventListener('mousedown', this.handleClickOutside);
        //     modalInner.addEventListener('mousedown', (event: MouseEvent) => {
        //         event.stopPropagation();
        //     });
        // }

        document.addEventListener('keydown', this.escModal, false);

        onOpen();
    }

    componentWillUnmount() {
        // handle the null without `!`
        const body = document.querySelector('body');
        // const modalOuter = document.querySelector<HTMLDivElement>('.cmds-modal');
        // const modalInner = document.querySelector<HTMLDivElement>('.cmds-modal__inner');

        if (body) {
            body.style.overflow = 'visible';
        }

        // if (modalOuter && modalInner) {
        //     modalOuter.removeEventListener('mousedown', this.handleClickOutside);
        //     modalInner.removeEventListener('mousedown', (event: MouseEvent) => {
        //         event.stopPropagation();
        //     });
        // }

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
            onClose,
            onCloseExclusions,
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
        });

        const modalStyle = {
            width: width && size !== 'large' ? width + 'px' : 'initial',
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
                <div className={modalClassList}>
                    <div
                        {...props}
                        aria-label={ariaLabel || heading}
                        aria-modal="true"
                        className={modalInnerClassList}
                        role="dialog"
                        style={modalStyle}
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
                                        overflowY: scrollableContent ? 'auto' : 'initial',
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
                                    <button className="cmds-modal__close" onClick={onClose}>
                                        <svg focusable="false" height="24" role="presentation" viewBox="0 0 24 24" width="24">
                                            <path d={closeSVGPath} fill="currentColor" />
                                        </svg>
                                    </button>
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
