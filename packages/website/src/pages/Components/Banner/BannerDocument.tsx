import React, {useEffect} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {BannerPreview} from './BannerPreview';
import {BannerExamples} from './BannerExamples';
import {Guideline} from '../../../components/Guideline';

const BannerDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Banner';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Banner"
                previewSlot={<BannerPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <div>
                            <p>
                            There are four states for banners:
                            </p>
                            <ul style={{marginBottom: '16px'}}>
                                <li>
                                    <strong>Information</strong>: general information for the user
                                </li>
                                <li>
                                    <strong>Success</strong>: confirmation that something has happened successfully
                                </li>
                                <li>
                                    <strong>Caution</strong>: something needs attention/action
                                </li>
                                <li>
                                    <strong>Error</strong>: something has gone wrong and needs attention
                                </li>
                            </ul>
                        </div>

                        <p>
                            There are also three different variants of the banner based on where the banner would be situated. The default banner is designed to be used in most situations, however,
                            in tigher, and enclosed box-like spaces we recommend the enclosed banner. For a less prominent banner we would use the simple banner. The different styles shouldn't mix and match in close proximity.
                        </p>
                    </Guideline>
                }
                exampleSlot={<BannerExamples />}
            />
        </div>
    );
};

export {BannerDocument};
