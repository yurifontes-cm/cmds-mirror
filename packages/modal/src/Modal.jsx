import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Modal.scss';

import {Button} from '../../button/src/Button';

class Modal extends PureComponent {
    static propTypes = {
        /** Adds button or text in the footer with its func. */
        actions: PropTypes.arrayOf(PropTypes.objectOf(PropTypes.oneOfType([PropTypes.func, PropTypes.string]))),
        /** Allows you to extend the classes. */
        className: PropTypes.string,
        /** Adds a modal heading. If not provided, no heading will appear. */
        heading: PropTypes.string,
        /**
         * Sets the height of the modal. Provide a pixel value and it will be converted to rem value automatically.
         * If not provided, it will be as tall as the content within.
         * If the modal dialog gets taller than the window size, the content area will be scrollable.
         */
        height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        /** Requires to set this function in the parent component. */
        toggleActive: PropTypes.func.isRequired,
        /**
         * Sets the width of the modal. Provide a pixel value and it will be converted to rem value automatically.
         * If not provided, will be as wide as the content within.
         * */
        width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    };

    static defaultProps = {
        actions: [],
    };

    convertPxToRem(px) {
        return `${Math.floor(px) / 16}rem`;
    }

    render() {
        const {actions, children, className, heading, height, toggleActive, width, ...props} = this.props;

        const classList = classNames(
            {
                'cmds-modal': true,
            },
            className
        );

        const modalStyle = {
            height: height ? this.convertPxToRem(height) : 'auto',
            width: width ? this.convertPxToRem(width) : 'auto',
        };

        return (
            <React.Fragment>
                <div className="cmds-modal__overlay" />
                <div {...props}
                    className={classList}
                    style={modalStyle}
                >
                    {heading && (
                        <header className="cmds-modal__header">
                            <h1>{heading}</h1>
                        </header>
                    )}

                    <div className="cmds-modal__content">{children}</div>

                    <footer className="cmds-modal__footer">
                        {actions.map((action, index) => (
                            <Button appearance={action.appearance}
                                key={index}
                                onClick={action.onClick}
                            >
                                {action.text}
                            </Button>
                        ))}
                    </footer>
                </div>
            </React.Fragment>
        );
    }
}

export {Modal};
