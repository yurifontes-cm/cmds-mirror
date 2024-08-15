import React from 'react';
import {NavLink} from 'react-router-dom';
import {Logo} from '../../components/Logo';
import {MenuIcon} from './MenuIcon';
import './HeaderNavigation.scss';

interface HeaderNavigationProps {
    children: React.ReactNode;
    onMenuClick: () => void;
    onClickGlobalSearch: () => void;
}
const HeaderNavigation = ({onClickGlobalSearch, onMenuClick, children}: HeaderNavigationProps) => {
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
            <div className="c-header-navigation__toolbar">
                {children}
            </div>
        </div>
    )
}

export {HeaderNavigation};