import React, {useContext} from 'react';
import classNames from 'classnames';
import {AgencyPanel} from './AgencyPanel';
import {hexToRgb} from '@cm-utils/hex-to-rgb';
import {SiteNavigation, SiteNavigationPanel} from '../SiteNavigation';
import {ActiveLayerContext} from '../../ActiveLayerContext';
import {ActivePageContext} from '../../ActivePageContext';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import {EmittedEvents} from '../../CmHeader.types';
import './AgencyHeader.scss';

const isLightHeader = (backgroundColor: string) => {
    const {red, green, blue} = hexToRgb(backgroundColor);

    const yiq = (red * 299 + green * 587 + blue * 114) / 1000;

    const MONOLITH_BRIGHTNESS_TEXT_SETTING = 173;

    return yiq > MONOLITH_BRIGHTNESS_TEXT_SETTING;
};

interface AgencyHeaderProps {
    backgroundColor: string;
    customSlot?: React.ReactNode;
    onEventEmitted: (eventName: EmittedEvents) => void;
}

const AgencyHeader = ({backgroundColor, customSlot, onEventEmitted}: AgencyHeaderProps) => {
    const {isHeaderLayerActive} = useContext(ActiveLayerContext);
    const {isTabsMode} = useContext(HeaderUserDataContext);

    const {isAgencyAdminPageActive} = useContext(ActivePageContext);

    return (
        <header
            className={classNames({
                'cmds-cm-header': true,
                'is-layer-active': isHeaderLayerActive,
                'qa-site-header': true,
                't-light-header': isLightHeader(backgroundColor),
                'cmds-cm-header--agency': true,
            })}
            role="banner">
            {!isTabsMode && (
                <AgencyPanel
                    onEventEmitted={onEventEmitted}
                    customSlot={customSlot}
                    backgroundColor={backgroundColor}
                />
            )}
            {!isAgencyAdminPageActive && (
                <SiteNavigationPanel isAgencyClient={true}>
                    <SiteNavigation />
                </SiteNavigationPanel>
            )}
        </header>
    );
};

export {AgencyHeader};
