import React, {useContext} from 'react';
import classNames from 'classnames';
import {CaretIcon} from '../Icons/CaretIcon';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import './AvatarMenuButton.scss';
import {Avatar} from './Avatar';
import {ScreenReaderText} from '../ScreenReaderText';

interface AvatarMenuButton {
    onClick: (event: any) => void;
    isActive: boolean;
}

const AvatarMenuButton = React.forwardRef<HTMLButtonElement, AvatarMenuButton>(
    ({onClick, isActive}: AvatarMenuButton, ref) => {
        const {name, email, accountType} = useContext(HeaderUserDataContext);

        return (
            <button
                ref={ref}
                aria-expanded="false"
                aria-haspopup="true"
                className={classNames({
                    'cmds-header__avatar-menu': true,
                    'cmds-header__avatar-menu--agency': accountType !== 'Direct',
                    'qa-member-menu-trigger': true,
                    'is-visible': isActive,
                })}
                onClick={onClick}>
                <strong className="cmds-header__avatar-name qa-logged-in-member-name">{name}</strong>
                <Avatar name={name!} email={email!} />
                <ScreenReaderText text="Open the sub menu with the enter key and close it with the escape key; use the up and down arrow keys to navigate." />
                <CaretIcon className="cmds-header__avatar-arrow" />
            </button>
        );
    }
);

export {AvatarMenuButton};
