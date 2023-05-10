import React from 'react';
import classNames from 'classnames';
import {CautionIcon, CloseCircleIcon, CloseIcon, InfoIcon, TickIcon} from '@cmds/icon';
import {IconButton} from '@cmds/button';
import './Banner.scss';

export interface BannerProps {
    /**
     * Adds styling to the component.
     */
    appearance: 'error' | 'info' | 'caution' | 'success';
    /**
     * Contents of the Banner.
     */
    children?: React.ReactNode | React.ReactNode[];
    /**
     * Display an icon.
     */
    hasIcon?: boolean;
    /**
     * An optional heading for the component.
     */
    heading?: string;
     /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * A hook to fire when the close button is clicked. To be set in the parent component.
     */
    onClose?: () => void;
    /**
     * Specifies the type of Banner.
     */
    type?: 'simple';
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

interface AppearanceDictionary {
    [key: string]: React.ReactNode;
}

const Banner = ({appearance = 'info', hasIcon = true, children, heading, id, onClose = () => {}, type = 'simple', qaOverride}: BannerProps) => {

    const callBackFn = onClose;

        const classList = classNames({
            'cmds-banner': true,
            'cmds-banner--has-close-button': callBackFn,
            [`cmds-banner--${appearance}`]: appearance,
            [`cmds-banner--${type}`]: type,
            [`qa-banner-${id}`]: !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const iconAppearanceTypes: AppearanceDictionary = {
            info: InfoIcon,
            success: TickIcon,
            error: CloseCircleIcon,
            caution: CautionIcon,
        };

        const AppearanceIcon = iconAppearanceTypes[appearance] as any || InfoIcon;

        const isAlertBanner = appearance === 'error';

    return (
        <div
            className={classList}
            role={isAlertBanner ? 'alert' : undefined}
            >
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
                    <div className="cmds-banner__close">
                        <IconButton
                            id={`banner-close-${id}`}
                            appearance="simple"
                            onClick={callBackFn}
                            iconTitle="Close the banner"
                        >
                            <CloseIcon size="small" />
                        </IconButton>
                    </div>
                )}
            </div>
    )
}

export {Banner};
