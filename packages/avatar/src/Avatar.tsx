import React, {useState, useEffect, useRef} from 'react';
import classNames from 'classnames';
import './Avatar.scss';
import {UserIcon} from '@cmds/icon';

import {
    isAlpha,
    isLowerCase,
    valueIncludes,
    splitValueByCharacter,
    getFirstLetters,
} from './avatarUtils';

const getNameInitials = (name: string) => {
    if (!name) {
        return '';
    }

    const names = name.trim().split(' ');
    const firstInitial = names[0].charAt(0);

    if (!isAlpha(firstInitial)) {
        return '';
    }

    if (names.length > 1) {
        const initialLimit = 2;
        const lastName = name.substr(name.indexOf(' ')).trim();
        const lastInitial = lastName.charAt(0);

        const showTwoInitials = `${firstInitial}${lastInitial}`.toUpperCase();

        const getInitials = () => {
            if (isLowerCase(lastInitial)) {
                return `${firstInitial}`.toUpperCase() + `${lastInitial}`;
            }

            if (valueIncludes(lastName, '-') && valueIncludes(lastName, ' ')) {
                const splitBySpace = splitValueByCharacter(lastName, ' ');
                const splitNameInitials = getFirstLetters(splitBySpace);

                return (splitBySpace.length <= initialLimit)
                    ? `${firstInitial}${splitNameInitials}`.toUpperCase()
                    : showTwoInitials;
            }

            if (valueIncludes(lastName, '-')) {
                const hyphenatedLastName = splitValueByCharacter(lastName, '-');
                const hyphenatedInitials = getFirstLetters(splitValueByCharacter(lastName, '-'));

                return (hyphenatedLastName.length <= initialLimit)
                    ? `${firstInitial}`.toUpperCase() + `${hyphenatedInitials}`
                    : showTwoInitials;
            }

            if (valueIncludes(lastName, ' ')) {
                // cover cases with:
                // - three names in total (first, middle, last)
                // - first name + last name with two words
                // if there are more than two words, take the first letter of the last word

                const multiLastName = splitValueByCharacter(lastName, ' ');
                const multiLastNameInitials = getFirstLetters(multiLastName);
                const multiLastInitial = multiLastName[multiLastName.length - 1].charAt(0);
                const hasInitialsNonAlpha = multiLastName.some(arrayItem => !isAlpha(arrayItem.charAt(0)));

                if (hasInitialsNonAlpha) {
                    return;
                }

                return (multiLastName.length <= initialLimit)
                    ? `${firstInitial}${multiLastNameInitials}`.toUpperCase()
                    : `${firstInitial}${multiLastInitial}`.toUpperCase();
            }

            else {
                return showTwoInitials;
            }
        }

        return getInitials();
    }

    return firstInitial.toUpperCase();
};

interface AvatarProps {
    /**
     * An image URL to be displayed in the component.
     */
    avatarUrl: string;
    /**
     * A unique identifier for the component.
     */
    id: string;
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
    /**
     * The status of the component.
     */
    status: 'active' | 'inactive';
}

/**
 * The Avatar displays a user’s image or initials based on data provided to the component.
 */
const Avatar = ({
    avatarUrl,
    id,
    name,
    qaOverride,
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
                [`qa-avatar-${id}`]: id && !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
            })}
        >
            {hasAvatar ? (
                <img className="cmds-avatar__gravatar" src={avatarUrl} alt={`${name ? `Avatar for ${name}` : 'User avatar'}`} />
            ) : (
                <React.Fragment>
                    {initials ? <div className="cmds-avatar__initials">{getNameInitials(name)}</div> : <UserIcon size="base" />}
                </React.Fragment>
            )}
        </div>
    )
}


export {Avatar};
