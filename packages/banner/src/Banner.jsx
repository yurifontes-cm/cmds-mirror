import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {CautionIcon, CloseCircleIcon, InfoIcon, TickIcon} from '@cmds/icon';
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

// eslint-disable-next-line max-len
const closeSVGPath = 'M12 10.586L6.707 5.293a1 1 0 0 0-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 0 0 1.414 1.414L12 13.414l5.293 5.293a1 1 0 0 0 1.414-1.414L13.414 12l5.293-5.293a1 1 0 1 0-1.414-1.414L12 10.586z';

class Banner extends PureComponent {
    static propTypes = {
        /**
         * Adds styling to the banner.
         */
        appearance: PropTypes.oneOf([
            'error',
            'info',
            'caution',
            'success',
        ]),
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Allows you to extend the classes of the icon
         */
        className: PropTypes.string,
        /**
         * Heading.
         */
        heading: PropTypes.string,
        /**
         * Requires to set this function in the parent component.
         */
        toggleActive: PropTypes.func.isRequired,
    };

    render() {
        const {
            appearance,
            children,
            className,
            heading,
            toggleActive,
        } = this.props;

        const appearanceTypes = {
            info: 'info',
            success: 'success',
            error: 'error',
            caution: 'caution',
        };

        const appearanceType = appearanceTypes[appearance];

        const classList = classNames({
            'cmds-banner': true,
            [`cmds-banner--${appearanceType}`]: appearanceType,
        }, className);

        const iconAppearanceTypes = {
            info: InfoIcon,
            success: TickIcon,
            error: CloseCircleIcon,
            caution: CautionIcon,
        };

        const AppearanceIcon = iconAppearanceTypes[appearance] || InfoIcon;

        return (
            <div
                className={classList}
                role="alert"
            >
                <div className="cmds-grid cmds-grid--fluid">
                    {appearanceType && (
                        <div className="cmds-banner__icon">
                            <AppearanceIcon isActive={true}
                                size="28"
                            />
                        </div>
                    )}
                    <div className="cmds-banner__content">
                        {heading && (
                            <h2 className="cmds-banner__heading">{heading}</h2>
                        )}
                        {children && (
                            <div className="cmds-banner__text">
                                {children}
                            </div>
                        )}
                    </div>
                </div>
                {toggleActive && (
                    <button className="cmds-banner__close"
                        onClick={toggleActive}
                    >
                        <svg focusable="false"
                            height="16"
                            role="presentation"
                            viewBox="0 0 24 24"
                            width="16">
                            <path d={closeSVGPath}
                                fill="#8e9aad"
                            />
                        </svg>
                    </button>
                )}
            </div>
        );
    }
}

export {Banner};
