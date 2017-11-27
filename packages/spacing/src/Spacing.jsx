import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Spacing.scss';

class Spacing extends PureComponent {
    static propTypes = {
        /** Automatically applies margin to all direct child components */
        auto: PropTypes.bool,
        /** Applies padding within the spacing component: Accepts: small, large, x-large, 2x-large, 3x-large, 4x-large, 5x-large */
        inner: PropTypes.string,
        /** Applies marign bottom below the spacing component. Accepts: small, large, x-large, 2x-large, 3x-large, 4x-large, 5x-large */
        outer: PropTypes.string,
    };

    render() {
        const {children, inner, outer, auto} = this.props;

        return (
            <div
                className={classNames({
                    'cmds-spacing': true,
                    [`cmds-spacing--inner-${inner}`]: inner,
                    [`cmds-spacing--outer-${outer}`]: outer,
                    ['cmds-spacing--auto']: auto,
                })}
            >
                {children}
            </div>
        );
    }
}

export {Spacing};
