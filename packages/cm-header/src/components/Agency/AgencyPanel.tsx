import React, {useContext} from 'react';
import classNames from 'classnames';
import {AgencyAdminNavigation} from './AgencyAdminNavigation';
import {AgencyClientNavigation} from './AgencyClientNavigation';
import {MemberNavigation} from '../MemberNavigation/MemberNavigation';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import {ActivePageContext} from '../../ActivePageContext';
import './AgencyPanel.scss';

const appendHashToHex = (color: string): string => (color.startsWith('#') ? color : `#${color}`);

interface AgencyPanelProps {
    backgroundColor: string;
}

const AgencyPanel = ({
    backgroundColor,
}: AgencyPanelProps) => {

    const {permissions} = useContext(HeaderUserDataContext);
    const {isAgencyAdminPageActive} = useContext(ActivePageContext);

    const hexBackground = appendHashToHex(backgroundColor);

    const isAgencyPanelActive = permissions!.admin === true && isAgencyAdminPageActive;

    return (
        <div
            className={classNames(
                {
                    'is-white': hexBackground === '#ffffff' || hexBackground === '#fff',
                },
                'cmds-header__agency-panel qa-agency-panel'
            )}
            style={{backgroundColor: hexBackground}}>
            <div className="cmds-header__inner">
                <div className="cmds-header__agency-panel-inner">
                    <nav>
                        {isAgencyPanelActive ? (
                            <AgencyAdminNavigation />
                        ) : (
                            <AgencyClientNavigation />
                        )}
                    </nav>
                    <MemberNavigation />
                </div>
            </div>
        </div>
    );
};

export {AgencyPanel};
