import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {CautionIcon, CloseCircleIcon, InfoIcon, TickIcon, InfoIconSimple} from '@cmds/icon';
import './Banner.scss';
import {CloseButton} from '@cmds/close-button';

export interface Props {
    appearance: 'error' | 'info' | 'caution' | 'success';
    children?: React.ReactNode | React.ReactNode[];
    hasIcon?: boolean;
    heading?: string;
    id: string;
    onClose?: () => void;
    toggleActive?: () => void;
    type?: 'simple';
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
        /**
         * Displays in a different type.
         */
        type: PropTypes.oneOf(['simple']),
    };

    static defaultProps = {
        appearance: 'info',
        hasIcon: true,
    };

    render() {
        const {appearance, children, hasIcon, heading, id, onClose, toggleActive, qaOverride, type} = this.props;

        const callBackFn = onClose || toggleActive;

        const classList = classNames({
            'cmds-banner': true,
            [`cmds-banner--${appearance}`]: appearance,
            [`cmds-banner--${type}`]: type,
            [`qa-banner--${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const iconAppearanceTypes: AppearanceDictionary = {
            info: InfoIcon,
            success: TickIcon,
            error: CloseCircleIcon,
            caution: CautionIcon,
        };

        const simpleIconTypes: AppearanceDictionary = {
            info: InfoIconSimple,
            success: TickIcon,
            error: CloseCircleIcon,
            caution: CautionIcon,
        }

        const iconTypes = type === 'simple' ? simpleIconTypes : iconAppearanceTypes

        const AppearanceIcon = iconTypes[appearance] || InfoIcon;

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
                    <CloseButton
                        className="cmds-banner__close"
                        ariaLabel="Close the banner"
                        onClick={callBackFn}
                        size="small"
                        spacing="wide"
                    />
                )}
            </div>
        );
    }
}

export {Banner};
