import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import './Menu.scss';

/**
 * A list of hyperlinks.
 */
class Menu extends PureComponent {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node,
    };

    render() {
        const {children} = this.props;

        return (
            <nav aria-label="Menu navigation"
                className="cmds-menu"
                id="menu-section"
                role="navigation"
            >
                <div className="cmds-spacing--auto-large">
                    {children}
                </div>
            </nav>
        );
    }
}

export {Menu};