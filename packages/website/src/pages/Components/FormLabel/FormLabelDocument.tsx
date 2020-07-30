import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {FormLabelPreview} from './FormLabelPreview';
import {FormLabelExamples} from './FormLabelExamples';
import {Guideline} from '../../../components/Guideline';

const FormLabelDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | FormLabel';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="FormLabel"
                previewSlot={<FormLabelPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            Form label provides a label-like appearance to a form element. This is primarily for form
                            groupings that aren't covered by our existing components which have labels built-in.
                        </p>
                    </Guideline>
                }
                exampleSlot={<FormLabelExamples />}
            />
        </div>
    );
};

export {FormLabelDocument};
