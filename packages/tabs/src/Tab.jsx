import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';

/**
 * desc
 */
class Tab extends PureComponent {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
    };

    static defaultProps = {

    }

    render() {
        const {
            children,
            className,
            id,
            ...props
        } = this.props;

        const classList = classNames({
            'cmds-tab': true,
        }, className);

        return (
            <div
                aria-labelledby={`tab-${id}`}
                className="cmds-tabs__panel"
                id={`tab-${id}`}
                role="tabpanel"
                tabindex="0"
                {...props}
            >
                {children}
            </div>
        );
    }
}

export {Tab};
