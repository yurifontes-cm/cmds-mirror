import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {RadioPreview} from './RadioPreview';
import {RadioExamples} from './RadioExamples';
import {Guideline} from '../../../components/Guideline';

const RadioDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Radio';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Radio"
                previewSlot={<RadioPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The radio type allows a single choice from a group of options and should not be on its own.
                        </p>
                    </Guideline>
                }
                exampleSlot={<RadioExamples />}
            />
        </div>
    );
};

export {RadioDocument};
