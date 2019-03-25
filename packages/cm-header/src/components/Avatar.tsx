import React, {PureComponent} from 'react';
import classNames from 'classnames';
import md5 from 'md5';
import {GRAVATAR_BASE_URL, GRAVATAR_FALLBACK_URL} from '../CmHeader.constants';
import {ArrowDownIcon} from '@cmds/icon';
import {I18N} from '../CmHeader.constants';
import './avatar.scss';

const getGravatarUrl = (email: string): string => `${GRAVATAR_BASE_URL}/${md5(email)}?d=${GRAVATAR_FALLBACK_URL}`;

interface Props {
    name: string;
    email: string;
    onClick: () => {};
    isActive: boolean;
}

class Avatar extends PureComponent<Props> {
    render() {
        const {name, email, onClick, isActive} = this.props;

        return (
            <button
                aria-expanded="false"
                aria-haspopup="true"
                className={classNames({
                    'c-user-name-avatar': true,
                    'c-drop-down-menu-container__trigger': true,
                    'qa-member-menu-trigger': true,
                    'is-visible': isActive,
                })}
                onClick={onClick}
            >
                <strong className="c-user-name-avatar__name">{name}</strong>
                <span className="c-user-name-avatar__avatar">
                    <img alt={`Avatar of ${name}`}
                        className="qa-avatar"
                        height="30"
                        id="avatar"
                        src={getGravatarUrl(email)}
                        width="30" />
                </span>
                <span className="h-hide-visually">{I18N.MENU_ASSISTANCE_TEXT}</span>
                <ArrowDownIcon className="c-user-name-avatar__arrow" />
            </button>
        );
    }
}

export {Avatar};
