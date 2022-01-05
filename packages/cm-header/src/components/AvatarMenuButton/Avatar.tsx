import React from 'react';
import md5 from 'md5';
import './Avatar.scss';

const GRAVATAR_BASE_URL = 'https://secure.gravatar.com/avatar';

const GRAVATAR_FALLBACK_URL =
    'https%3A%2F%2Fimg.createsend.com%2Fimg%2F_new-setup%2Favatars%2Favatar-30x30-2x.png&s=60';

const getGravatarUrl = (email: string): string => `${GRAVATAR_BASE_URL}/${md5(email)}?d=${GRAVATAR_FALLBACK_URL}`;

interface Avatar {
    email: string;
    name: string;
}

const Avatar = ({email, name}: Avatar) => {
    return (
        <span className="cmds-header-avatar">
            <img
                alt={`Avatar of ${name}`}
                className="qa-avatar"
                height="30"
                id="avatar"
                src={getGravatarUrl('samantac@campaignmonitor.com')}
                width="30"
            />
        </span>
    );
};

export {Avatar};
