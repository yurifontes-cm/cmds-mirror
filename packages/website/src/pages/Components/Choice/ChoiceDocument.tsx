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
                            The radio type allows a single choice from a group of options and should not be on its own.
                            The checkbox type allows one or multiple options to be selected.
                        </p>

                        <p>
                            In the panel appearance, a label will always resemble a heading, unless a heading is
                            specified, in which case the label will show as smaller text beneath the heading.
                        </p>
                        <p>The indeterminate checkbox is used for communicating partially selected groups.</p>
                    </Guideline>
                }
                exampleSlot={<ChoiceExamples />}
            />
        </div>
    );
};

export {ChoiceDocument};
