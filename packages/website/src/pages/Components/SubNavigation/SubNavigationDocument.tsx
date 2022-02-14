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
                        <p>
                            SubNavigation is the sub navigation of the Campaign Monitor product. It is used when there
                            are multiple pages or sub pages for the same feature. It is used in the sidebar of a page,
                            and in responsive pages where the sidebar stacks on top of the content.
                        </p>
                    </Guideline>
                }
                exampleSlot={<SubNavigationExamples />}
            />
        </div>
    );
};
