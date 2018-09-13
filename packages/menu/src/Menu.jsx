import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import './Menu.scss';

/**
 * A list of hyperlinks.
 *
 * ## Accessibility
 *
 * It is recommended to provide the accessible name through the `ariaLabel` prop.
 */
class Menu extends PureComponent {
    static propTypes = {
        /** Adds ARIA label. */
        ariaLabel: PropTypes.string,
        /** Child elements. */
        children: PropTypes.node,
    };

    render() {
        const {
            ariaLabel,
            children,
            ...props
        } = this.props;

        return (
            <nav {...props}
                aria-label={ariaLabel}
                className="cmds-menu qa-menu"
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
