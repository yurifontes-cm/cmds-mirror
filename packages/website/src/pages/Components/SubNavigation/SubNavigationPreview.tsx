import React, {useEffect, useState} from 'react';
import {HashRouter as Router} from 'react-router-dom';
import {SubNavigation, SubNavigationItem, SubNavigationProvider} from '@cmds/sub-navigation';

export const SubNavigationPreview = () => (
    <Router>
        <SubNavigationProvider>
            <SubNavigation responsive={true}>
                <SubNavigationItem
                    appearance="primary"
                    name="Chris Wright"
                    to="https://google.com"
                    linkType="external"
                />
                <SubNavigationItem appearance="primary" name="Samantha Crome" to="/overview/getstarted" linkType="internal" />
                <SubNavigationItem
                    appearance="primary"
                    name="Georgie Cooke"
                    to="/components/sub-navigation"
                    linkType="internal"
                />
            </SubNavigation>
        </SubNavigationProvider>
    </Router>
);
