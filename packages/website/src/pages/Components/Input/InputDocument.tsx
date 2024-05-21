import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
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
                            For a multi-line input, use <Link to="/components/textarea">Textarea</Link> instead.
                        </p>
                        <p className="cmds-docs-styled-links">
                            An Input can have an icon inside of it. This icon can be an <Link to="/components/button/examples?viewCategory=iconButton">IconButton</Link>. If required, an
                            Input can have a <Link to="/components/button/examples?viewCategory=button">Button</Link> or <Link to="/components/select">Select</Link> to the right of it.
                        </p>
                    </Guideline>
                }
                exampleSlot={<InputExamples />}
            />
        </div>
    );
};

export {InputDocument};
