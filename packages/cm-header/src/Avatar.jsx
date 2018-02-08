import React from 'react';
import md5 from 'md5';

const GRAVATAR_BASE_URL = 'https://secure.gravatar.com/avatar';

const GRAVATAR_FALLBACK_URL = 'https%3A%2F%2Fimg.createsend.com%2Fimg%2F_new-setup%2Favatars%2Favatar-30x30-2x.png&s=60';

const getGravatarUrl = email => `${GRAVATAR_BASE_URL}/${md5(email)}?d=${GRAVATAR_FALLBACK_URL}`;

const Avatar = ({name, email}) => (
    <React.Fragment>
        <strong className="c-user-name-avatar__name">{name}</strong>
        <span className="c-user-name-avatar__avatar">
            <img alt={`Avatar of ${name}`}
                height="30"
                id="avatar"
                src={getGravatarUrl(email)}
                width="30"
            />
        </span>
    </React.Fragment>
);

export {Avatar};
