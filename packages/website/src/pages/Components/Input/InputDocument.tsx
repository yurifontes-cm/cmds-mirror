import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {InputPreview} from './InputPreview';
import {InputExamples} from './InputExamples';
import {Guideline} from '../../../components/Guideline';

const InputDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Input';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Input"
                previewSlot={<InputPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            An input is designed as a single line of editable text. For a multi-line input, use Textarea
                            instead.
                        </p>
                        <p>
                            An Input can have an icon inside of it. This icon can be an icon Button. If required, an
                            Input can have a Button or Select to the right of it.
                        </p>
                    </Guideline>
                }
                exampleSlot={<InputExamples />}
            />
        </div>
    );
};

export {InputDocument};
