import React from 'react';
import md5 from 'md5';
import {GRAVATAR_BASE_URL, GRAVATAR_FALLBACK_URL} from '../../CmHeader.constants';

const getGravatarUrl = email => `${GRAVATAR_BASE_URL}/${md5(email)}?d=${GRAVATAR_FALLBACK_URL}`;

const Avatar = ({name, email}) => (
    <React.Fragment>
        <strong className="c-user-name-avatar__name">{name}</strong>
        <span className="c-user-name-avatar__avatar">
            <img alt={`Avatar of ${name}`}
                className="qa-avatar"
                height="30"
                id="avatar"
                src={getGravatarUrl(email)}
                width="30" />
        </span>
    </React.Fragment>
);

export {Avatar};
