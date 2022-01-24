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
            const initialLimit = 2;
            const lastName = name.substr(name.indexOf(' ')).trim();
            const lastInitial = lastName.charAt(0);

            const isLastInitialLowercase = lastInitial === lastInitial.toLowerCase();

            const lastNameIncludes = (value: string, character: string) => {
                return value.includes(character) ? true : false;
            }

            const isLastNameHyphenated = lastNameIncludes(lastName, '-');
            const isLastNameMultiName = lastNameIncludes(lastName, ' ');

            const getInitials = () => {
                if (isLastInitialLowercase) {
                    return `${firstInitial}${lastInitial}`;
                }

                if (isLastNameHyphenated) {
                    const hyphenatedLastName = lastName.split('-');
                    const lastHyphenatedInitials = hyphenatedLastName.map(name => name[0]).join('');

                    return `${firstInitial}${lastHyphenatedInitials}`;
                }

                if (isLastNameMultiName) {
                    // limit these multi last names to two separate names (with just one space)
                    // it will cover middle names which is fine
                    // but we are restricted by the UI to keep it at 2 initials after the first name
                    const multiNameLastName = lastName.split(' ');

                    if (multiNameLastName.length <= initialLimit) {
                        const lastNameInitials = multiNameLastName.map(name => name[0]).join('');

                        return `${firstInitial}${lastNameInitials}`;
                    }

                    else {
                        // if the second to last name includes more than two words,
                        // assume the last word is the last name,
                        // and take that initial
                        const lastNameInitial = multiNameLastName[multiNameLastName.length - 1].substr(0, 1);

                        return `${firstInitial}${lastNameInitial}`;
                    }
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
