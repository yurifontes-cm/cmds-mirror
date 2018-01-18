import React, {Component} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Modal.scss';

import {Button} from '../../button/src/Button';

class Modal extends Component {
    static propTypes = {
        action: PropTypes.objectOf(PropTypes.oneOfType([PropTypes.func, PropTypes.string])),
        /** Adds a base styling to the button */
        appearance: PropTypes.oneOf(['primary', 'secondary', 'danger', 'link', 'none']),
        /** Allows you to extend the classes */
        className: PropTypes.string,
        /** Adds a modal heading */
        heading: PropTypes.string,
        /** Toggle the modal dialog */
        isActive: PropTypes.bool.isRequired,
        toggleActive: PropTypes.func,
    };

    static defaultProps = {
        appearance: 'primary',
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
        const {action, appearance, children, className, heading, isActive, ...props} = this.props;

        const classList = classNames({}, className);

        return (
            <dialog {...props}
                className={classList}
                ref={ref => (this.dialog = ref)}
            >
                <div>
                    {heading && <h1>{heading}</h1>}
                    {children}
                </div>
                {action && (
                    <div>
                        <Button appearance={appearance}>Close</Button>
                    </div>
                )}
            </dialog>
        );
    }
}

export {Modal};
