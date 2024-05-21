import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {ChoicePreview} from './ChoicePreview';
import {ChoiceExamples} from './ChoiceExamples';
import {Guideline} from '../../../components/Guideline';

const ChoiceDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Choice';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Choice"
                previewSlot={<ChoicePreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            In the Choice, the radio type allows a single choice from a group of options and should not be on its own.
                            The checkbox type allows one or multiple options to be selected. The <code>base-panel</code> appearance
                            is designed to be a flexible component that has the same behaviour as radio or choice options in forms.
                        </p>

                        <p>
                            In the <code>panel</code> appearance, a label will always resemble a heading, unless a heading is
                            specified, in which case the label will show as smaller text beneath the heading.
                        </p>
                    </Guideline>
                }
                exampleSlot={<ChoiceExamples />}
            />
        </div>
    );
};

export {ChoiceDocument};
