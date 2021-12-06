import React, {useEffect} from 'react';
import './Color.css';
import {PageHeading} from '../../../components/PageHeading';
import {ColorSwatch} from './ColorSwatch';
import {ColorLayout} from './ColorLayout';
import {ColorGroup} from './ColorGroup';
import {
    typographyColours,
    feedbackColours,
    linksColours,
    borderColours,
    backgroundColours,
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

const Color = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Color';
    }, []);

    return (
        <div>
            <PageHeading
                title="Color"
                introduction="Our color palette creates visual hierarchy between elements on a page, below are sets of color applied to different aspects of our user interfaces."
            />
            <div style={{marginTop: '48px'}}>
                <ColorLayout columns={3}>
                    <ColorGroup title="Typography" colors={typographyColours} />
                    <ColorGroup title="Feedback" colors={feedbackColours} />
                    <ColorGroup title="Links" colors={linksColours} />
                </ColorLayout>

                <ColorLayout columns={3}>
                    <ColorGroup title="Backgrounds" colors={backgroundColours} />
                    <ColorGroup title="Borders" colors={borderColours} />
                </ColorLayout>

                <ColorLayout columns={3}>
                    <ColorGroup title="Statuses" colors={statusColours} />
                    <ColorGroup title="Data visualization" colors={dataVizColours} />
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
