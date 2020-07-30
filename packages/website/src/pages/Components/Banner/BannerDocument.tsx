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
                        <p>
                            There are four types of banners:
                            <ul>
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
                        </p>
                    </Guideline>
                }
                exampleSlot={<BannerExamples />}
            />
        </div>
    );
};

export {BannerDocument};
