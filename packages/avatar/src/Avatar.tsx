import React, {useState, useEffect, useRef} from 'react';
import classNames from 'classnames';
import './Avatar.scss';
import {UserIcon} from '@cmds/icon';

const isAlpha = (char: string) => (/^[a-zA-Z]$/).exec(char);

const getNameInitials = (name: string) => {
    if (!name) {
        return '';
    }

    const names = name.trim().split(' ');
    const firstInitial = names[0].substr(0, 1);

    if (!isAlpha(firstInitial)) {
        return '';
    }

    if (names.length > 1) {
        const lastInitial = names[names.length - 1].substr(0, 1);

        return isAlpha(lastInitial) ? `${firstInitial}${lastInitial}`.toUpperCase() : '';
    }

    return firstInitial.toUpperCase();
};

interface AvatarProps {
    avatarUrl: string;
    name: string;
    size?: 'small' | 'base' | 'large';
    status: 'active' | 'inactive';
}

/**
 * The Avatar displays a user’s image or initials based on data provided to the component.
 */
const Avatar = ({
    avatarUrl,
    name,
    children,
    size = 'base',
    status,
}: AvatarProps) => {

    const initials = getNameInitials(name);

    const [isUsingGravatar, setIsUsingGravatar] = useState(false);

    useEffect(() => {
        fetch(avatarUrl)
            .then((res) => setIsUsingGravatar(res.status < 400));
    }, []);

    // the following should ideally be only `isUsingGravatar`; state isn’t working with
    // the useEffect at the moment
    const hasAvatar = avatarUrl && isUsingGravatar;

    return (
        <div
            className={classNames({
                'cmds-avatar': true,
                [`cmds-avatar--status-${status}`]: status,
                [`cmds-avatar--size-${size}`]: size,
                'cmds-avatar--is-gravatar-active': hasAvatar,
            })}
        >
            {hasAvatar ? (
                <img className="cmds-avatar__gravatar" src={avatarUrl} alt={`${name ? `Avatar for ${name}` : 'User avatar'}`} />
            ) : (
                <React.Fragment>
                    {initials ? <div className="cmds-avatar__initials">{getNameInitials(name)}</div> : <UserIcon size="base" />}
                </React.Fragment>
            )}
            {children}
        </div>
    )
}


export {Avatar};
