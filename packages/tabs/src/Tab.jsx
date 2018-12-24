import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';

/**
 * Individual Tab for the Tabs component.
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
        /**
         * Supplementary text for the Tab.
         */
        supplementaryText: PropTypes.string,
    };

    render() {
        const {
            children,
            className,
            id,
            supplementaryText,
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
                tabIndex="0"
                {...props}
            >
                {children}
            </div>
        );
    }
}

export {Tab};
