import React, {useEffect, useState} from 'react';
import {HashRouter as Router} from 'react-router-dom';
import {SubNavigation, SubNavigationItem} from '@cmds/sub-navigation';

export const SubNavigationPreview = () => (
    <Router>
        <SubNavigation responsive={true}>
            <SubNavigationItem name="Chris Wright" to="https://google.com" linkType="external" />
            <SubNavigationItem name="Ryan Yu" to="/overview/getstarted" linkType="internal" />
            <SubNavigationItem name="Georgie Cooke" to="/components/sub-navigation" linkType="internal" />
        </SubNavigation>
    </Router>
);
