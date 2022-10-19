import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {CheckboxPreview} from './CheckboxPreview';
import {CheckboxExamples} from './CheckboxExamples';
import {Guideline} from '../../../components/Guideline';

const CheckboxDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Checkbox';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Checkbox"
                previewSlot={<CheckboxPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            Use the checkbox when one or multiple options can be selected.
                        </p>
                        <p>The indeterminate checkbox is used for communicating partially selected groups.</p>
                    </Guideline>
                }
                exampleSlot={<CheckboxExamples />}
            />
        </div>
    );
};

export {CheckboxDocument};
