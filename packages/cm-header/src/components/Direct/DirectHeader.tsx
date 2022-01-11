import React, {useContext} from 'react';
import classNames from 'classnames';
import {SiteNavigation, SiteNavigationPanel} from '../SiteNavigation';
import {MemberNavigation} from '../MemberNavigation/MemberNavigation';
import {ActiveLayerContext} from '../../ActiveLayerContext';

interface DirectHeaderProps {
    hasErrors?: boolean;
}

const DirectHeader = ({hasErrors}: DirectHeaderProps) => {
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
                <MemberNavigation />
            </SiteNavigationPanel>
        </header>
    );
};

export {DirectHeader};
