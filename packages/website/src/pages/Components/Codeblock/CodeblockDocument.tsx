import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {CodeblockPreview} from './CodeblockPreview';
import {CodeblockExamples} from './CodeblockExamples';
import {Guideline} from '../../../components/Guideline';

const CodeblockDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Codeblock';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Codeblock"
                previewSlot={<CodeblockPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The Codeblock is used to demonstrate a sample of code, it is restricted to one language at a
                            time and is not intended to be editable. It optionally can contain a copy button which will
                            copy all text in the block.
                        </p>
                    </Guideline>
                }
                exampleSlot={<CodeblockExamples />}
            />
        </div>
    );
};

export {CodeblockDocument};
