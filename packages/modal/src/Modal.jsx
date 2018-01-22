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
         * Sets the height of the modal. If not provided, will be as tall as the content within.
         * If the modal dialog gets taller than the window size, the content area will be scrollable.
         */
        height: PropTypes.number,
        /** Toggles the modal dialog. */
        isActive: PropTypes.bool.isRequired,
        /** Requires to set this function in the parent component. */
        toggleActive: PropTypes.func.isRequired,
        /** Sets the height of the modal. If not provided, will be as wide as the content within. */
        width: PropTypes.number,
    };

    static defaultProps = {
        actions: [],
        isActive: false,
    };

    componentDidMount() {
        if (this.props.isActive) {
            this.show();
        }

        document.addEventListener('keyup', e => {
            if (e.keyCode === 27) {
                this.hide();
            }
        });
    }

    componentDidUpdate() {
        if (this.props.isActive) {
            this.show();
        }
    }

    show() {
        this.dialog.showModal();
    }

    hide() {
        this.props.toggleActive();
    }

    render() {
        const {actions, children, className, heading, isActive, ...props} = this.props;

        const classList = classNames({}, className);

        return (
            <dialog {...props}
                className={classList}
                ref={ref => (this.dialog = ref)}
            >
                {heading && (
                    <header>
                        <h1>{heading}</h1>
                    </header>
                )}

                <div>{children}</div>

                <footer>
                    {actions.map((action, index) => (
                        <Button appearance={action.appearance}
                            key={index}
                            onClick={action.onClick}
                        >
                            {action.text}
                        </Button>
                    ))}
                </footer>
            </dialog>
        );
    }
}

export {Modal};
