import React, {useEffect} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {SubNavigationPreview} from './SubNavigationPreview';
import {SubNavigationExamples} from './SubNavigationExamples';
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
                        <p>Sub NAAAAV</p>
                    </Guideline>
                }
                exampleSlot={<SubNavigationExamples />}
            />
        </div>
    );
};
