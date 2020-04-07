import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {CautionIcon, CloseCircleIcon, CloseIcon, InfoIcon, TickIcon} from '@cmds/icon';
import './Banner.scss';

// eslint-disable-next-line max-len
const closeSVGPath =
    'M12 10.586L6.707 5.293a1 1 0 0 0-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 0 0 1.414 1.414L12 13.414l5.293 5.293a1 1 0 0 0 1.414-1.414L13.414 12l5.293-5.293a1 1 0 1 0-1.414-1.414L12 10.586z';

export interface Props {
    appearance: 'error' | 'info' | 'caution' | 'success';
    children?: React.ReactNode | React.ReactNode[];
    hasIcon?: boolean;
    heading?: string;
    id: string;
    onClose?: () => void;
    toggleActive?: () => void;
    qaOverride?: string;
}

interface AppearanceDictionary {
    [key: string]: string;
}

/**
 * ## Accessibility
 *
 * This component uses `role="alert"` which will send out an accessible alert event to assistive technologies, which notifies the user.
 *
 * Using the alert role on an element implies that element has `aria-live="assertive"`.
 */
class Banner extends PureComponent<Props, {}> {
    static propTypes = {
        /**
         * Adds styling to the banner.
         */
        appearance: PropTypes.oneOf(['error', 'info', 'caution', 'success']),
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Display an icon. (Default: true)
         */
        hasIcon: PropTypes.bool,
        /**
         * Heading.
         */
        heading: PropTypes.string,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string,
        /**
         * A hook to fire when the close button is clicked. To be set in the parent component.
         */
        onClose: PropTypes.func,
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
         */
        qaOverride: PropTypes.string,
    };

    static defaultProps = {
        appearance: 'info',
        hasIcon: true,
    };

    render() {
        const {appearance, children, hasIcon, heading, id, onClose, toggleActive, qaOverride} = this.props;

        const callBackFn = onClose || toggleActive;

        const classList = classNames({
            'cmds-banner': true,
            [`cmds-banner--${appearance}`]: appearance,
            [`qa-banner--${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const iconAppearanceTypes: AppearanceDictionary = {
            info: InfoIcon,
            success: TickIcon,
            error: CloseCircleIcon,
            caution: CautionIcon,
        };

        const AppearanceIcon = iconAppearanceTypes[appearance] || InfoIcon;

        return (
            <div className={classList} role="alert">
                <div className="cmds-banner__inner">
                    {appearance && hasIcon && (
                        <div className="cmds-banner__icon">
                            <AppearanceIcon isActive={true} size="28" />
                        </div>
                    )}
                    <div className="cmds-banner__content cmds-g-break-word">
                        {heading && <h2 className="cmds-banner__heading">{heading}</h2>}
                        {children && <div className="cmds-banner__text">{children}</div>}
                    </div>
                </div>
                {callBackFn && (
                    <button aria-label="Close the banner" className="cmds-banner__close" onClick={callBackFn}>
                        <CloseIcon size="16" />
                    </button>
                )}
            </div>
        );
    }
}

export {Banner};
