import React, {useEffect} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import { FileInputPreview} from './FileInputPreview';
import { FileInputExamples} from './FileInputExamples';
import {Guideline} from '../../../components/Guideline';

export const FileInputDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | FileInput';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="FileInput"
                previewSlot={<FileInputPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        The FileInput contains a visual input and button. Either area can be clicked to prompt the user
                        to upload a file (or multiple files) via their device’s file explorer. The input displays the file
                        path after files have been selected. The FileInput generally appears as part of a flow with a
                        separate submit button on the page.
                    </Guideline>
                }
                exampleSlot={<FileInputExamples />}
            />
        </div>
    );
};
