import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Box.scss';

class Box extends PureComponent {
    static propTypes = {
        /**
         * Adds styling to the box.
         */
        appearance: PropTypes.oneOf(['dark']),
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
    };

    render() {
        const {
            appearance,
            children,
            className,
        } = this.props;

        const classList = classNames({
            'cmds-box': true,
            [`cmds-box--${appearance}`]: appearance,
        }, className);

        return (
            <div
                className={classList}
            >
                {children}
            </div>
        );
    }
}

export {Box};
