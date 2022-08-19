import React, {useState, useEffect, useRef} from 'react';
import {Avatar as SolarAvatar} from '@solar/react-avatar';
import classNames from 'classnames';
import './Avatar.scss';
import {UserIcon} from '@cmds/icon';

import {
    getNameInitials,
} from './avatarUtils';

interface AvatarProps {
    /**
     * An image URL to be displayed in the component.
     */
    avatarUrl: string;
    /**
     * A custom fallback for the component when the `avatarUrl` is empty and the `name` does not show initials. By default shows a [UserIcon](/#/components/icon/examples?viewCategory=component-icon&size=x-large&icon=UserIcon).
     */
    customFallback?: React.ReactNode;
    /**
     * Signals if the `avatarUrl` returns a valid URL.
     */
    hasValidAvatarUrl: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Signals if the component is active.
     */
    isActive: boolean;
    /**
     * The name to be passed into the component. Will be used to create a fallback when the `avatarUrl` returns empty.
     */
    name: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Specifies the size of the component.
     */
    size?: 'small' | 'base' | 'large';
}

type IconSize = 'small' | 'base';

/**
 * The Avatar displays a user’s image or initials based on data provided to the component.
 */
const Avatar = ({
    avatarUrl,
    customFallback,
    hasValidAvatarUrl = false,
    id,
    isActive = true,
    name,
    qaOverride,
    size = 'base',
}: AvatarProps) => {

    const initials = getNameInitials(name);

    const showInitials = {
        'small': initials.substring(0, 1),
        'base': initials,
        'large': initials,
    }

    const iconSize = {
        'small': 'small',
        'base': 'base',
        'large': 'base',
    }

    const showFallback = customFallback ? customFallback : <UserIcon size={iconSize[size] as IconSize} />;

    return (
        <SolarAvatar
            initials={showInitials[size]}
            fallbackIcon={showFallback}
            className={classNames({
            'cmds-avatar': true,
            [`cmds-avatar--size-${size}`]: size,
            'cmds-avatar--is-inactive': !isActive,
            'cmds-avatar--is-gravatar-active': hasValidAvatarUrl,
            [`qa-avatar-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        })} />
        // <div
            // className={classNames({
            //     'cmds-avatar': true,
            //     [`cmds-avatar--size-${size}`]: size,
            //     'cmds-avatar--is-inactive': !isActive,
            //     'cmds-avatar--is-gravatar-active': hasValidAvatarUrl,
            //     [`qa-avatar-${id}`]: id && !qaOverride,
            //     [`qa-${qaOverride}`]: qaOverride,
            // })}
        // >
        //     {hasValidAvatarUrl ? (
        //         <img className="cmds-avatar__gravatar" src={avatarUrl} alt={`${name ? `Avatar for ${name}` : 'User avatar'}`} />
        //     ) : (
        //         <React.Fragment>
        //             {initials
        //                 ? <div className="cmds-avatar__initials">{showInitials[size]}</div>
        //                 : showFallback
        //             }
        //         </React.Fragment>
        //     )}
        // </div>
    )
}


export {Avatar};
