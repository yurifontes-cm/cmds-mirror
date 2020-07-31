import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {StatusBarPreview} from './StatusBarPreview';
import {StatusBarExamples} from './StatusBarExamples';
import {Guideline} from '../../../components/Guideline';

const StatusBarDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | StatusBar';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="StatusBar"
                previewSlot={<StatusBarPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p className="cmds-docs-styled-links">
                            The StatusBar is used as an indicator of strength and is typically used with an <a href="/#/components/input">Input</a> or
                            <a href="/#/components/typeahead">Typeahead</a>.
                        </p>
                    </Guideline>
                }
                exampleSlot={<StatusBarExamples />}
            />
        </div>
    );
};

export {StatusBarDocument};
