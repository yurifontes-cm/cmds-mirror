import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {TextareaPreview} from './TextareaPreview';
import {TextareaExamples} from './TextareaExamples';
import {Guideline} from '../../../components/Guideline';

const TextareaDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Textarea';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Textarea"
                previewSlot={<TextareaPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>A textarea is designed for multi-line editable text. For a single-line, use Input.</p>
                    </Guideline>
                }
                exampleSlot={<TextareaExamples />}
            />
        </div>
    );
};

export {TextareaDocument};
