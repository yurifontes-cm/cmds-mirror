import React, {useContext} from 'react';
import classNames from 'classnames';
import {SiteNavigation, SiteNavigationPanel} from '../SiteNavigation';
import {MemberNavigation} from '../MemberNavigation/MemberNavigation';
import {ActiveLayerContext} from '../../ActiveLayerContext';
import {EmittedEvents} from '../../CmHeader.types';

interface DirectHeaderProps {
    hasErrors?: boolean;
    customSlot?: React.ReactNode;
    onEventEmitted: (eventName: EmittedEvents) => void;
}

const DirectHeader = ({hasErrors, customSlot, onEventEmitted}: DirectHeaderProps) => {
    const {isHeaderLayerActive} = useContext(ActiveLayerContext);

    return (
        <header
            className={classNames({
                'cmds-cm-header': true,
                'is-layer-active': isHeaderLayerActive,
                'cmds-header--theme-purple': true,
                'qa-site-header': true,
                'qa-site-header-direct': true,
                'cmds-cm-header--direct': true,
            })}
            role="banner">
            <SiteNavigationPanel isAgencyClient={false}>
                <SiteNavigation hasErrors={hasErrors} />
                <MemberNavigation onEventEmitted={onEventEmitted} customSlot={customSlot} />
            </SiteNavigationPanel>
        </header>
    );
};

export {DirectHeader};
