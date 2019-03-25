import React, {PureComponent} from 'react';
import classNames from 'classnames';
import md5 from 'md5';
import {GRAVATAR_BASE_URL, GRAVATAR_FALLBACK_URL} from '../CmHeader.constants';
import {ArrowDownIcon} from '@cmds/icon';
import {I18N} from '../CmHeader.constants';
import {AccountType} from '../CmHeader.types';
import './avatar-menu.scss';

const getGravatarUrl = (email: string): string => `${GRAVATAR_BASE_URL}/${md5(email)}?d=${GRAVATAR_FALLBACK_URL}`;

interface Props {
    name: string;
    email: string;
    onClick: () => {};
    isActive: boolean;
    accountType: AccountType;
}

class AvatarMenu extends PureComponent<Props> {
    render() {
        const {name, email, onClick, isActive, accountType} = this.props;

        return (
            <button
                aria-expanded="false"
                aria-haspopup="true"
                className={classNames({
                    'cmds-header__avatar-menu': true,
                    'cmds-header__avatar-menu--agency': accountType !== 'Direct',
                    'c-drop-down-menu-container__trigger': true,
                    'qa-member-menu-trigger': true,
                    'is-visible': isActive
                })}
                onClick={onClick}
            >
                <strong className="cmds-header__avatar-name">{name}</strong>
                <span className="cmds-header__avatar-image">
                    <img alt={`Avatar of ${name}`} className="qa-avatar" height="30" id="avatar" src={getGravatarUrl(email)} width="30" />
                </span>
                <span className="h-hide-visually">{I18N.MENU_ASSISTANCE_TEXT}</span>
                <ArrowDownIcon className="cmds-header__avatar-arrow" />
            </button>
        );
    }
}

export {AvatarMenu};
