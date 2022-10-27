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
                    </Guideline>
                }
                exampleSlot={<FileInputExamples />}
            />
        </div>
    );
};
