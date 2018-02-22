import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import './Menu.scss';

class Menu extends PureComponent {
    static propTypes = {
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

/**
 * Component will accept children
 * it will style a list and its links
 * it will not style a heading
 * It will provide spacing if there are multiple divs
 */
