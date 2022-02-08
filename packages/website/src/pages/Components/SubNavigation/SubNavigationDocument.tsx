import React, {useEffect} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import { SubNavigationPreview} from './SubNavigationPreview';
import { SubNavigationExamples} from './SubNavigationExamples';
import {Guideline} from '../../../components/Guideline';

export const SubNavigationDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | SubNavigation';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="SubNavigation"
                previewSlot={<SubNavigationPreview />}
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
                exampleSlot={<SubNavigationExamples />}
            />
        </div>
    );
};
