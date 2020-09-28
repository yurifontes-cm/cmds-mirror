import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {TagPreview} from './TagPreview';
import {TagExamples} from './TagExamples';
import {Guideline} from '../../../components/Guideline';

const TagDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Tag';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Tag"
                previewSlot={<TagPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p className="cmds-docs-styled-links">
                            The select should be used for displaying a large number of options above six where you can
                            only select one option. The Select can have grouped options. It should not be used for
                            navigation. For even larger lists use <a href="/#/components/typeahead">Typeahead</a>.
                        </p>
                    </Guideline>
                }
                exampleSlot={<TagExamples />}
            />
        </div>
    );
};

export {TagDocument};
