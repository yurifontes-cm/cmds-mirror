import React, {useState, useEffect, useRef} from 'react';
import classNames from 'classnames';
import './Avatar.scss';
import {UserIcon} from '@cmds/icon';

const isAlpha = (char: string) => (/^[a-zA-Z]$/).exec(char);

const getNameInitials = (name: string) => {
    if (!name) {
        return '';
    }

    // if the name is a [] and is greater than length 1
    // need to treat the strings separately like first name and last name

    if (Array.isArray(name)) {
        const firstInitial = name[0].substr(0, 1);
        const lastName = name[name.length - 1].trim().split(' ');

        // if the lastName has a lowercase to start with, e.g.:
        // d’Orsay, de’Ath, da Silva, van Leeuwen, van Laar Veth
        // take the first letter and print it, ignore the rest of the name regardless of length
        // and regardless of spaces

        const getLastInitial = name[name.length - 1].substr(0, 1);
        const isLastInitialLowercase = getLastInitial === getLastInitial.toLowerCase();

        // otherwise grab all the first letters of the lastName
        // probably to a certain limit, maybe 2 or 3

        // if the last name has hyphens then take the first letter and then first letters after a hyphen
        // what to do if the name is:
        // `Priya Shankar-McDonald-Brown`
        // `Jessica de’Anth-Hansel`
        // or even `Jessica Hansel-de’Anth`

        const lastInitials = lastName.map(name => name[0]).join('');

        if (!isAlpha(firstInitial)) {
            return '';
        }

        // also need to check if the last initial is alphabetical and not numeric

        return isLastInitialLowercase ? `${firstInitial}${getLastInitial}` : `${firstInitial}${lastInitials}`.toUpperCase();
    } else {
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
    }
};

interface AvatarProps {
    avatarUrl: string;
    name: React.ReactNode[];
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
