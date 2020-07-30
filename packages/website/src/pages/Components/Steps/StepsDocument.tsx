import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {StepsPreview} from './StepsPreview';
import {StepsExamples} from './StepsExamples';
import {Guideline} from '../../../components/Guideline';

const StepsDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Steps';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Steps"
                previewSlot={<StepsPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The steps are designed to guide users through a linear flow of tasks that need completing in
                            a single page or modal.
                        </p>
                    </Guideline>
                }
                exampleSlot={<StepsExamples />}
            />
        </div>
    );
};

export {StepsDocument};
