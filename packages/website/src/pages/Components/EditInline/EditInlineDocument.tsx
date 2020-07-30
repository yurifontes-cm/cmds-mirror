import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {EditInlinePreview} from './EditInlinePreview';
import {EditInlineExamples} from './EditInlineExamples';
import {Guideline} from '../../../components/Guideline';

const EditInlineDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | EditInline';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="EditInline"
                previewSlot={<EditInlinePreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            EditInline exists to provide easy access to editing a piece of text, such as a name of a
                            Journey, rather than causing you to perform additional interactions for a simple task.
                        </p>
                    </Guideline>
                }
                exampleSlot={<EditInlineExamples />}
            />
        </div>
    );
};

export {EditInlineDocument};
