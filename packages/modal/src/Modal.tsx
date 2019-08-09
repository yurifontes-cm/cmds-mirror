import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Modal.scss';

import {Button} from '@cmds/button';

// eslint-disable-next-line max-len
const closeSVGPath =
    // eslint-disable-next-line max-len
    'M12 10.586L6.707 5.293a1 1 0 0 0-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 0 0 1.414 1.414L12 13.414l5.293 5.293a1 1 0 0 0 1.414-1.414L13.414 12l5.293-5.293a1 1 0 1 0-1.414-1.414L12 10.586z';

interface ActionObject {
    [key: string]: any;
}

interface Props {
    actions: ActionObject[];
    ariaLabel?: string;
    children: React.ReactNode | React.ReactNode[];
    className?: string;
    closeButton: boolean;
    footerText?: string;
    heading?: string;
    height?: number;
    onClose: () => void;
    onOpen: () => void;
    position: 'fixed' | 'absolute' | 'scrollable';
    scrollableContent: boolean;
    width?: number;
}

/**
 * A secondary window with information that catches the attention of the user and temporarily covers the content of the page,
 * but is still within the context of the task.
 */
class Modal extends PureComponent<Props> {
    static propTypes = {
        /** Adds button or text in the footer with its func. */
        actions: PropTypes.arrayOf(PropTypes.objectOf(PropTypes.oneOfType([PropTypes.func, PropTypes.string]))),
        /** Adds the aria-label. By default, the title will be added if not provided. */
        ariaLabel: PropTypes.string,
        /** Child elements. */
        children: PropTypes.node.isRequired,
        /** Allows you to extend the classes. */
        className: PropTypes.string,
        /** Turns on/off close button */
        closeButton: PropTypes.bool,
        /** Adds footer text. */
        footerText: PropTypes.string,
        /** Adds a modal heading. If not provided, no heading will appear. */
        heading: PropTypes.string,
        /** A hook to fire when the close button is clicked. To be set in the parent component. */
        onClose: PropTypes.func.isRequired,
        /** Triggers when the modal is open */
        onOpen: PropTypes.func,
        /** Sets the position of the modal, whether it is fixed or requires scrolling. */
        position: PropTypes.oneOf(['fixed', 'scrollable']),
        /**
         * Specifies if the content of the Modal should be scrollable.
         */
        scrollableContent: PropTypes.bool,
        /**
         * Sets the width of the modal. Provide a pixel value and it will be converted to rem value automatically.
         * If not provided, will be as wide as the content within.
         */
        width: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    };

    static defaultProps = {
        actions: [],
        closeButton: true,
        onClose: () => {},
        onOpen: () => {},
        position: 'fixed',
        scrollableContent: true,
    };

    componentDidMount() {
        const {onOpen} = this.props;
        const body = document.querySelector('body');

        if (body) {
            body.style.overflow = 'hidden';
        }

        document.addEventListener('keydown', this.escModal, false);

        onOpen();
    }

    componentWillUnmount() {
        // handle the null without !
        const body = document.querySelector('body');

        if (body) {
            body.style.overflow = 'visible';
        }

        document.removeEventListener('keydown', this.escModal, false);
    }

    escModal = (event: KeyboardEvent) => {
        const {onClose} = this.props;

        event.stopPropagation();

        if (!this.props.closeButton) {
            return;
        }

        if (event.key === 'Esc' || event.key === 'Escape') {
            onClose();
        }
    };

    convertPxToRem = (pxVal: number) => {
        // Extract to util
        // Sometimes the border of modal dialog gets unclear so rounded up the number to get the crispy border.
        return `${(Math.floor(pxVal) / 16).toFixed(2)}rem`;
    };

    render() {
        const {
            actions,
            ariaLabel,
            children,
            className,
            closeButton,
            position,
            footerText,
            heading,
            onClose,
            onOpen,
            scrollableContent,
            width,
            ...props
        } = this.props;

        const modalInnerClassList = classNames({
            'cmds-modal__inner': true,
            'is-active': true
        });

        const modalClassList = classNames('cmds-modal', className);

        const modalStyle = {
            width: width ? this.convertPxToRem(width) : 'auto',
            position: (position === 'scrollable') ? 'absolute' : position,
        };

        const modalContentStyle = {
            overflowY: (scrollableContent === true) ? 'auto' : 'initial',
        };

        return (
            <div className={modalClassList}>
                <div
                    {...props}
                    aria-label={ariaLabel || heading}
                    aria-modal="true"
                    className={modalInnerClassList}
                    role="dialog"
                    style={modalStyle}
                    tabIndex={0}
                >
                    <header className="cmds-modal__header">
                        {heading && <h1 className="cmds-modal__heading">{heading}</h1>}
                        {closeButton && (
                            <button className="cmds-modal__close" onClick={onClose}>
                                <svg focusable="false" height="24" role="presentation" viewBox="0 0 24 24" width="24">
                                    <path d={closeSVGPath} fill="currentColor" />
                                </svg>
                            </button>
                        )}
                    </header>

                    <div
                        className="cmds-modal__content"
                        style={modalContentStyle}
                    >
                        {children}
                    </div>

                    <footer className="cmds-modal__footer">
                        {actions.map((action, index) => {
                            const {appearance, text, onClick, ...actionProps} = action;

                            return (
                                <span className="cmds-modal__action" key={index}>
                                    <Button
                                        {...actionProps}
                                        appearance={appearance}
                                        className="cmds-modal__btn"
                                        id="modal-button"
                                        key={index}
                                        onClick={onClick}
                                    >
                                        {text}
                                    </Button>
                                </span>
                            );
                        })}
                    </footer>

                    {footerText && <p className="cmds-modal__footer-text">{footerText}</p>}
                </div>
            </div>
        );
    }
}

export {Modal};
