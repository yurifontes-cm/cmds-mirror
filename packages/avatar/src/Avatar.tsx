import React, {useState, useEffect, useRef} from 'react';
import classNames from 'classnames';
import './Avatar.scss';
import {UserIcon} from '@cmds/icon';

const isAlpha = (char: string) => (/^[a-zA-Z]$/).exec(char);

const getNameInitials = (name: string) => {
    if (!name) {
        return '';
    }

    if (Array.isArray(name)) {
        const firstInitial = name[0].substr(0, 1);
        const lastName = name[name.length - 1].trim().split(/[' '-]/);

        const getLastInitial = name[name.length - 1].substr(0, 1);
        const isLastInitialLowercase = getLastInitial === getLastInitial.toLowerCase();

        // what to do if the name is:
        // `Priya Shankar-McDonald-Brown`
        // `Lysette Leighton-Amaro Quartz`
        // we should consider truncating this to just one letter, for triple-barrelled
        // names or for last names that end up having three letters
        // pick the first letter only.

        const lastInitials = lastName.map(name => name[0]).join('');

        if (!isAlpha(firstInitial)) {
            return '';
        }

        const getInitials = () => {
            if (!isAlpha(getLastInitial)) {
                return firstInitial.toUpperCase();
            }

            if (isLastInitialLowercase) {
                return `${firstInitial}${getLastInitial}`;
            }

            else {
                return `${firstInitial}${lastInitials}`.toUpperCase();
            }
        }

        return getInitials();
    } else {
        const names = name.trim().split(' ');
        const firstInitial = names[0].substr(0, 1);

        if (!isAlpha(firstInitial)) {
            return '';
        }

        if (names.length > 1) {
            const lastName = name.substr(name.indexOf(' '));
            const lastInitial = lastName.trim().charAt(0);
            const isLastNameHyphenated = lastName.includes('-');

            // we might be taking a middle name here, but how do we tell
            // can assume last name if:
            // - lowercase first letter e.g. da Silva, van Leeuwen
            // - if hyphenated

            const isLastInitialLowercase = lastInitial === lastInitial.toLowerCase();

            const getInitials = () => {
                if (isLastNameHyphenated) {
                    const hyphenatedLastName = lastName.trim().split('-');
                    const lastHyphenatedInitials = hyphenatedLastName.map(name => name[0]).join('')

                    return `${firstInitial}${lastHyphenatedInitials}`;
                }

                if (isLastInitialLowercase) {
                    return `${firstInitial}${lastInitial}`;
                }

                else {
                    return `${firstInitial}${lastInitial}`.toUpperCase();
                }
            }

            return getInitials();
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
