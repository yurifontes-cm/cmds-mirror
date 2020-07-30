import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {IconPreview} from './IconPreview';
import {IconExamples} from './IconExamples';
import {Guideline} from '../../../components/Guideline';

const IconDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Icon';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Icon"
                previewSlot={<IconPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>For visual indicators, the icon is the preferred method.</p>
                    </Guideline>
                }
                exampleSlot={<IconExamples />}
            />
        </div>
    );
};

export {IconDocument};
