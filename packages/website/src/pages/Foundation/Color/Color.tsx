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

            <ColorLayout gridTemplateColumns="1fr 1fr 1fr">
                <ColorGroup title="Typography" colors={typographyColours} />
                <ColorGroup title="Feedback" colors={feedbackColours} />
                <ColorGroup title="Links" colors={linksColours} />
            </ColorLayout>

            <ColorLayout gridTemplateColumns="1fr 1fr 1fr" marginTop="0px">
                <ColorGroup title="Backgrounds" colors={backgroundColours} />
                <ColorGroup title="Borders" colors={borderColours} />
            </ColorLayout>

            <ColorLayout gridTemplateColumns="1fr 1fr 1fr" marginTop="0px">
                <ColorGroup title="Statuses" colors={statusColours} />
                <ColorGroup title="Data visualization" colors={dataVizColours} />
                <ColorGroup title="Code syntax" colors={codeColours} />
            </ColorLayout>


            <ColorLayout gridTemplateColumns="1fr 1fr 1fr 1fr" marginTop="0px">
                <ColorGroup title="Greys" colors={greyColours} />
                <ColorGroup title="Greens" colors={greenColours} />
                <ColorGroup title="Blues" colors={blueColours} />
                <div>
                    <ColorGroup title="Reds" colors={redColours} />
                    <ColorGroup title="Oranges" colors={orangeColours} />
                </div>
            </ColorLayout>

            <ColorLayout gridTemplateColumns="1fr 1fr 1fr 1fr" marginTop="0px">


            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">

                <h2>Teal</h2>
                    <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="teal"
                            backgroundColor="#51cfdb"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Teal"
                            description="$cmds-g-color-teal"
                        />

                        <ColorSwatch
                            id="teal-light"
                            backgroundColor="#beedf2"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Teal light"
                            description="$cmds-g-color-teal-light"
                        />

                        <ColorSwatch
                            id="teal-lighter"
                            backgroundColor="#e9f9fb"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Teal lighter"
                            description="$cmds-g-color-teal-lighter"
                        />
                    </div>
                </div>


                <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                <h2>Aquamarine</h2>
                    <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="aquamarine"
                            backgroundColor="#3cd7ab"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Aquamarine"
                            description="$cmds-g-color-aquamarine"
                        />

                        <ColorSwatch
                            id="aquamarine-light"
                            backgroundColor="#b6f0df"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Aquamarine light"
                            description="$cmds-g-color-aquamarine-light"
                        />

                        <ColorSwatch
                            id="aquamarine-lighter"
                            backgroundColor="#e7faf4"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Aquamarine lighter"
                            description="$cmds-g-color-aquamarine-lighter"
                        />
                    </div>
                </div>

                <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                    <h2>Periwinkle</h2>
                    <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="periwinkle"
                            backgroundColor="#5675dc"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Periwinkle"
                            description="$cmds-g-color-periwinkle"
                        />

                        <ColorSwatch
                            id="periwinkle-light"
                            backgroundColor="#C0CBF2"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Periwinkle light"
                            description="$cmds-g-color-periwinkle-light"
                        />

                        <ColorSwatch
                            id="periwinkle-lighter"
                            backgroundColor="#eaeefb"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Periwinkle lighter"
                            description="$cmds-g-color-periwinkle-lighter"
                        />
                    </div>
                </div>

                <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                    <h2>Purple</h2>
                    <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="purple"
                            backgroundColor="#7856ff"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Purple"
                            description="$cmds-g-color-purple"
                        />

                        <ColorSwatch
                            id="purple-light"
                            backgroundColor="#ccc0ff"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Purple light"
                            description="$cmds-g-color-purple-light"
                        />

                        <ColorSwatch
                            id="purple-lighter"
                            backgroundColor="#eeeaff"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Purple lighter"
                            description="$cmds-g-color-purple-lighter"
                        />
                    </div>
                </div>

                <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                    <h2>Yellow</h2>
                    <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="yellow"
                            backgroundColor="#dcbd56"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Yellow"
                            description="$cmds-g-color-yellow"
                        />

                        <ColorSwatch
                            id="yellow-light"
                            backgroundColor="#f2e6c0"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Yellow light"
                            description="$cmds-g-color-yellow-light"
                        />

                        <ColorSwatch
                            id="yellow-lighter"
                            backgroundColor="#fbf7ea"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Yellow lighter"
                            description="$cmds-g-color-yellow-lighter"
                        />
                    </div>
                </div>

                <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                    <h2>Tangerine</h2>
                    <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="tangerine"
                            backgroundColor="#dc7e56"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Tangerine"
                            description="$cmds-g-color-tangerine"
                        />

                        <ColorSwatch
                            id="tangerine-light"
                            backgroundColor="#f2cfc0"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Tangerine light"
                            description="$cmds-g-color-tangerine-light"
                        />

                        <ColorSwatch
                            id="tangerine-lighter"
                            backgroundColor="#fbefea"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Tangerine lighter"
                            description="$cmds-g-color-tangerine-lighter"
                        />
                    </div>
                </div>

            </ColorLayout>
        </div>
    );
};

export {Color};
