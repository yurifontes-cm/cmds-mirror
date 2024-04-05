import React from 'react';
import {NavLink} from 'react-router-dom';
import {Logo} from '../../components/Logo';
import {MenuIcon} from './MenuIcon';
import './HeaderNavigation.scss';
import {SearchIcon} from '@cmds/icon';

const HeaderNavigation = ({onClickGlobalSearch, onMenuClick}) => {
    return (
        <div className="c-header-navigation">
            <div className="c-header-navigation__logo">
                <NavLink to="/">
                    <Logo />
                </NavLink>
            </div>
            <div className="c-header-navigation__menu">
                <button onClick={onMenuClick} type="button"><MenuIcon /><span className="cmds-g-visuallyhidden">Menu</span></button>
            </div>
            <div className="c-header-navigation__search">
                <button onClick={onClickGlobalSearch} type="button"><SearchIcon size="base" /><span className="cmds-g-visuallyhidden">Search</span></button>
            </div>
        </div>
    )
}

export {HeaderNavigation};