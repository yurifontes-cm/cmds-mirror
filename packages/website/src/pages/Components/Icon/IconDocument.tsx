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
                        <p>
                            Icons are used as a visual aid to differentiate actions and labels. Avoid relying solely on icons to communicate to the user.
                            Ensure that associated copy supports the action and describes the visual.
                        </p>
                        <p>
                            Some CMDS icons use <a href="https://feathericons.com/">Feather</a>, which are licensed
                            under the <a href="https://mit-license.org/">MIT License</a>.
                        </p>
                    </Guideline>
                }
                exampleSlot={<IconExamples />}
            />
        </div>
    );
};

export {IconDocument};
