import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Banner.scss';

/**
 * The banner is a box, usually with a background and border colour, that is colour coded based on its purpose. Blue generally represents
 * information, whereas green is often displayed following a successful action.
 *
 * ## Accessibility
 *
 * The CMDS banner boxes will add the alert role which will send out an accessible alert event
 * to assistive technology products which can then notify the user about it.
 *
 * Using the alert role on an element implies that element has `aria-live="assertive"`.
 */

class Banner extends PureComponent {
    static propTypes = {
        /**
         * Adds accent color at the left.
         */
        accentColor: PropTypes.oneOf([
            'green',
        ]),
        /**
         * Adds styling to the banner.
         */
        appearance: PropTypes.oneOf([
            'error',
            'info',
            'normal',
            'success',
        ]),
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
    };

    render() {
        const {
            accentColor,
            appearance,
            children,
            className,
        } = this.props;

        const appearanceTypes = {
            info: 'info',
            success: 'success',
            error: 'error',
            normal: 'normal',
        };

        const appearanceType = appearanceTypes[appearance];

        const classList = classNames({
            'cmds-banner': true,
            [`cmds-banner--${appearanceType}`]: appearanceType,
            [`cmds-banner--accent-${accentColor}`]: accentColor,
        }, className);

        return (
            <div
                className={classList}
                role="alert"
            >
                {children}
            </div>
        );
    }
}

export {Banner};
