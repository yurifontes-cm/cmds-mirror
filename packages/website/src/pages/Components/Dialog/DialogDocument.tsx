import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {DialogPreview} from './DialogPreview';
import {DialogExamples} from './DialogExamples';
import {Guideline} from '../../../components/Guideline';

const DialogDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Dialog';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Dialog"
                previewSlot={<DialogPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The dialog is designed to be a fully flexible modal implementation giving you control over
                            anything that is used within the content area, and the size of the dialog itself.
                        </p>
                    </Guideline>
                }
                exampleSlot={<DialogExamples />}
            />
        </div>
    );
};

export {DialogDocument};
