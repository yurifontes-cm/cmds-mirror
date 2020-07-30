import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

interface ToasterProps {
    children: React.ReactNode | React.ReactNode[];
    position: 'bottom-right' | 'bottom-left' | 'top-left' | 'top-right';
}

class Toaster extends PureComponent<ToasterProps> {
    static propTypes = {
        /**
         * Contents of the Toaster. Should be the `Toast` component.
         */
        children: PropTypes.node.isRequired,
        /**
         * Specifies the position of the component relative to the parent element (apply `position: relative` to the parent).
         */
        position: PropTypes.oneOf([
            'bottom-right',
            'bottom-left',
            'top-left',
            'top-right',
        ]),
    };

    static defaultProps = {
        position: 'bottom-left',
    }

    render() {
        const {
            children,
            position,
        } = this.props;

        const classList = classNames(
            {
                'cmds-toaster': true,
                [`cmds-toaster--${position}`]: true,
            }
        );

        return (
            <div className={classList}>
                {children}
            </div>
        );
    }
}
export {Toaster};
