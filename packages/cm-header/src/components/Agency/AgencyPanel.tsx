import React, {useContext} from 'react';
import classNames from 'classnames';
import {AgencyAdminNavigation} from './AgencyAdminNavigation';
import {AgencyClientNavigation} from './AgencyClientNavigation';
import {MemberNavigation} from '../MemberNavigation/MemberNavigation';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import {ActivePageContext} from '../../ActivePageContext';
import {EmittedEvents} from '../../CmHeader.types';
import './AgencyPanel.scss';

const appendHashToHex = (color: string): string => (color.startsWith('#') ? color : `#${color}`);

interface AgencyPanelProps {
    backgroundColor: string;
    customSlot?: React.ReactNode;
    onEventEmitted: (eventName: EmittedEvents) => void;
}

const AgencyPanel = ({backgroundColor, customSlot, onEventEmitted}: AgencyPanelProps) => {
    const {permissions} = useContext(HeaderUserDataContext);
    const {isAgencyAdminPageActive} = useContext(ActivePageContext);

    const hexBackground = appendHashToHex(backgroundColor);

    const isAgencyPanelActive = permissions!.admin === true && isAgencyAdminPageActive;
    const agencyStyles = {
        backgroundColor: hexBackground,
        '--cmds-agency-background-color': hexBackground,
    } as React.CSSProperties;

    return (
        <div
            className={classNames(
                {
                    'is-white': hexBackground === '#ffffff' || hexBackground === '#fff',
                },
                'cmds-header__agency-panel qa-agency-panel'
            )}
            style={agencyStyles}>
            <div className="cmds-header__inner">
                <div className="cmds-header__agency-panel-inner">
                    <nav>{isAgencyPanelActive ? <AgencyAdminNavigation /> : <AgencyClientNavigation />}</nav>
                    <MemberNavigation onEventEmitted={onEventEmitted} customSlot={customSlot} />
                </div>
            </div>
        </div>
    );
};

export {AgencyPanel};
