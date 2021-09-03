import React, {PureComponent} from 'react';
import {DarkModeContext} from '@cmds/dark-mode-provider';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {CautionIcon, CloseCircleIcon, InfoIcon, TickIcon} from '@cmds/icon';
import './Banner.scss';
import {CloseButton} from '@cmds/close-button';

export interface Props {
    appearance: 'error' | 'info' | 'caution' | 'success';
    children?: React.ReactNode | React.ReactNode[];
    hasIcon?: boolean;
    heading?: string;
    id: string;
    onClose?: () => void;
    type?: 'simple';
    qaOverride?: string;
    version?: 'legacy' | 'current' | 'next';
}

interface AppearanceDictionary {
    [key: string]: React.ReactNode;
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
         * Adds styling to the component.
         */
        appearance: PropTypes.oneOf(['error', 'info', 'caution', 'success']),
        /**
         * Contents of the Banner.
         */
        children: PropTypes.node.isRequired,
        /**
         * Display an icon.
         */
        hasIcon: PropTypes.bool,
        /**
         * An optional heading for the component.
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
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
         */
        qaOverride: PropTypes.string,
        /**
         * Specifies the type of Banner.
         */
        type: PropTypes.oneOf(['simple']),
        /**
         * Provides us with the ability to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
        /**
         * Sets the theme for the component.
         */
        theme: PropTypes.oneOf(['light', 'dark']),
    };

    static contextType = DarkModeContext;
    context!: React.ContextType<typeof DarkModeContext>;

    static defaultProps = {
        appearance: 'info',
        hasIcon: true,
        version: 'current',
        theme: 'light',
    };

    render() {
        const {appearance, children, hasIcon, heading, id, onClose, qaOverride, type, version} = this.props;
        const {theme} = this.context;
        const callBackFn = onClose;

        const classList = classNames({
            'cmds-banner': true,
            [`cmds-banner--${appearance}`]: appearance,
            [`cmds-banner--theme-${theme}`]: theme,
            [`cmds-banner--${type}`]: type,
            [`qa-banner--${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
            [`cmds-banner--version-${version}`]: true,
        });

        const iconAppearanceTypes: AppearanceDictionary = {
            info: InfoIcon,
            success: TickIcon,
            error: CloseCircleIcon,
            caution: CautionIcon,
        };

        const AppearanceIcon = iconAppearanceTypes[appearance] as any || InfoIcon;

        return (
            <div className={classList} role="alert">
                <div className="cmds-banner__inner">
                    {appearance && hasIcon && (
                        <div className="cmds-banner__icon">
                            <AppearanceIcon size="28" />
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
