import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Box.scss';

/**
 * The box is a flexible outlined component. It serves as an entry point to more detailed information. Boxes grow in height but will remain
 * the width of their parent.
 */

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
