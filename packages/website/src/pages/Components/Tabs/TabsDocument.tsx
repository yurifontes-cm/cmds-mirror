import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {TabsPreview} from './TabsPreview';
import {TabsExamples} from './TabsExamples';
import {Guideline} from '../../../components/Guideline';

const TabsDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Tabs';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Tabs"
                previewSlot={<TabsPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            Tabs should group similar information on the same page. Tab labels should clearly and simply
                            describe the associated tab’s content, setting user expectations for what is within the tab.
                        </p>
                        <p> Tab labels should not consist of anything other than text. </p>
                        <p>Any content can be included inside of a tab.</p>
                    </Guideline>
                }
                exampleSlot={<TabsExamples />}
            />
        </div>
    );
};

export {TabsDocument};
