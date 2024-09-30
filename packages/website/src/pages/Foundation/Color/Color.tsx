import React, {useEffect, useState} from 'react';
import './Color.css';
import {PageHeading} from '../../../components/PageHeading';
import {ColorLayout} from './ColorLayout';
import {ColorGroup} from './ColorGroup';
import {Tabs, Tab} from '@cmds/tabs';
import {
    codeColours,
    statusColours,
    dataVizColours,
    greenColours,
    greyColours,
    blueColours,
    redColours,
    orangeColours,
    tealColours,
    aquamarineColours,
    periwinkleColours,
    purpleColours,
    yellowColours,
    tangerineColours,
    redColoursEnvelope,
    blueColoursEnvelope,
    greenColoursEnvelope,
    coralColoursEnvelope,
    blackColoursEnvelope,
    greyColoursEnvelope,
} from './ColorData';

import {
    typographyColours,
    feedbackColours,
    linksColours,
    borderColours,
    backgroundColours,
    formColours,
} from './ColorDataLightTheme';

import {
    typographyColoursDark,
    feedbackColoursDark,
    linksColoursDark,
    borderColoursDark,
    backgroundColoursDark,
    formColoursDark,
} from './ColorDataDarkTheme';


const Color = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Color';
    }, []);

    const [activeTheme, setActiveTheme] = useState('light');

    return (
        <div>
            <PageHeading
                title="Color"
                introduction="Our color palette creates visual hierarchy between elements on a page, below are sets of color applied to different aspects of our user interfaces."
            />
            <div style={{marginTop: '48px'}}>
            <Tabs
                id="tab-theme"
                label="Theme"
                appearance="default"
                activeTab={activeTheme}
                onSelect={(tab, tabId) => {
                        setActiveTheme(tabId as string);

                    }}>
                    <Tab topSpacing="none" id="light" title="Light theme">
                        <ColorLayout columns={3}>
                            <ColorGroup title="Typography" colors={typographyColours} />
                            <ColorGroup title="Feedback" colors={feedbackColours} />
                            <ColorGroup title="Links" colors={linksColours} />
                        </ColorLayout>

                        <ColorLayout columns={3}>
                            <ColorGroup title="Backgrounds" colors={backgroundColours} />
                            <ColorGroup title="Form" colors={formColours} />
                            <ColorGroup title="Borders" colors={borderColours} />
                        </ColorLayout>
                    </Tab>

                    {/* Dark theme */}
                    <Tab topSpacing="none" id="dark" title="Dark theme">
                        <ColorLayout columns={3}>
                            <ColorGroup title="Typography" colors={typographyColoursDark} />
                            <ColorGroup title="Feedback" colors={feedbackColoursDark} />
                            <ColorGroup title="Links" colors={linksColoursDark} />
                        </ColorLayout>

                        <ColorLayout columns={3}>
                            <ColorGroup title="Form" colors={formColoursDark} />
                            <ColorGroup title="Backgrounds" colors={backgroundColoursDark} />
                            <ColorGroup title="Borders" colors={borderColoursDark} />
                        </ColorLayout>
                    </Tab>
                </Tabs>


                <ColorLayout columns={3}>
                    <ColorGroup title="Data visualization" colors={dataVizColours} />
                    <ColorGroup title="Statuses" colors={statusColours} />
                    <ColorGroup title="Code syntax" colors={codeColours} />
                </ColorLayout>



                <ColorLayout columns={4} title="Envelope primary palette">
                    <ColorGroup colors={blackColoursEnvelope} />
                    <ColorGroup colors={greyColoursEnvelope} />
                    <ColorGroup colors={purpleColours} />
                    <ColorGroup colors={tealColours} />
                </ColorLayout>

                <ColorLayout columns={4} title="Envelope secondary palette">
                    <ColorGroup colors={blueColoursEnvelope} />
                    <ColorGroup colors={periwinkleColours} />
                    <ColorGroup colors={greenColoursEnvelope} />
                    <ColorGroup colors={tangerineColours} />

                    <ColorGroup colors={coralColoursEnvelope} />
                    <ColorGroup colors={aquamarineColours} />
                    <ColorGroup colors={yellowColours} />
                    <ColorGroup colors={redColoursEnvelope} />
                </ColorLayout>

                <ColorLayout columns={4} title="CMDS palette">
                    <ColorGroup colors={greyColours} />
                    <ColorGroup colors={greenColours} />
                    <ColorGroup colors={blueColours} />
                    <div>
                        <ColorGroup colors={redColours} />
                        <ColorGroup colors={orangeColours} />
                    </div>
                </ColorLayout>
            </div>
        </div>
    );
};

export {Color};
