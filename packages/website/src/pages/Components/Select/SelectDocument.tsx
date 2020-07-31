import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {SelectPreview} from './SelectPreview';
import {SelectExamples} from './SelectExamples';
import {Guideline} from '../../../components/Guideline';

const SelectDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Select';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Select"
                previewSlot={<SelectPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p className="cmds-docs-styled-links">
                            The select should be used for displaying a large number of options above six where you can
                            only select one option. The Select can have grouped options. It should not be used for
                            navigation. For even larger lists use <a href="/#/components/typeahead">Typeahead</a>.
                        </p>
                    </Guideline>
                }
                exampleSlot={<SelectExamples />}
            />
        </div>
    );
};

export {SelectDocument};
