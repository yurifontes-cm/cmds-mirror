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
                        <p className="cmds-docs-styled-links">
                            An input is designed as a single line of editable text.
                            For a multi-line input, use <a href="/#/components/textarea">Textarea</a> instead.
                        </p>
                        <p className="cmds-docs-styled-links">
                            An Input can have an icon inside of it. This icon can be an <a href="/#/components/button/examples?viewCategory=iconButton">IconButton</a>. If required, an
                            Input can have a <a href="/#/components/button/examples?viewCategory=button">Button</a> or <a href="/#/components/select">Select</a> to the right of it.
                        </p>
                    </Guideline>
                }
                exampleSlot={<InputExamples />}
            />
        </div>
    );
};

export {InputDocument};
