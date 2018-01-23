import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Banner.scss';

class Banner extends PureComponent {
    static propTypes = {
        /**
         * Adds styling to the banner.
         */
        appearance: PropTypes.oneOf(['info', 'success']),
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
            'cmds-banner': true,
            [`cmds-banner--${appearance}`]: appearance,
        }, className);

        return (
            <div
                aria-live="polite"
                className={classList}
                role="alert"
            >
                {children}
            </div>
        );
    }
}

export {Banner};
