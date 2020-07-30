import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {LozengePreview} from './LozengePreview';
import {LozengeExamples} from './LozengeExamples';
import {Guideline} from '../../../components/Guideline';

const LozengeDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Lozenge';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Lozenge"
                previewSlot={<LozengePreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            A Lozenge should only be used as a singular label or indicator, most often alongside text.
                            It is not a “tag”; it should not appear more than once at a time.
                        </p>
                    </Guideline>
                }
                exampleSlot={<LozengeExamples />}
            />
        </div>
    );
};

export {LozengeDocument};
