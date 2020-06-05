import React from 'react';
import {Spacing} from '@cmds/spacing';
import {WalkthroughIntroduction} from './../WalkthroughIntroduction';
import {Banner} from '@cmds/banner';

const BuildACMApp = () => {
    return (
        <React.Fragment>
            <WalkthroughIntroduction heading="Build a CM App">
                A choose your own adventure approach to building a JS CM App.
            </WalkthroughIntroduction>
            <Spacing top="small" bottom="small">
                <Banner appearance="caution" heading="Work in progress">
                    This article is currently being worked on please ignore or use at your own risk.
                </Banner>
            </Spacing>
            <Spacing top="medium" bottom="small">
                <h3>Getting an app loaded</h3>
                <p>See CreateMonolithApp</p>
                <p>Go to Settign an app layout</p>
            </Spacing>
            <Spacing top="medium" bottom="small">
                <h3>Setting up a layout/App skeleton</h3>
                <p>Creating a layout</p>
                <p>If your app needs navigation/multiple views go to "Multiple views and navigation"</p>
                <p>If your app needs to fetch data from the server go to "Fetching Data"</p>
            </Spacing>
            <Spacing top="medium" bottom="small">
                <h3>Multiple views and navigation</h3>
                <p>React Router</p>
                <p>If your app needs to fetch data from the server go to "Fetching Data"</p>
            </Spacing>
            <Spacing top="medium" bottom="small">
                <h3>Fetching Data</h3>
                <p>React Router</p>
                <p>If your app needs to have access to user data go to "Storing User Data"</p>
                <p>If your app needs to store app related data go to "Saving User Data"</p>
            </Spacing>
            <Spacing top="medium" bottom="small">
                <h3>Storing User Data</h3>
                <p></p>
            </Spacing>
            <Spacing top="medium" bottom="small">
                <h3>Storing App Data</h3>
                <p></p>
            </Spacing>
        </React.Fragment>
    );
};

export {BuildACMApp};
