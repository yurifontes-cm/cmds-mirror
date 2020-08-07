import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {ToastPreview} from './ToastPreview';
import {ToastExamples} from './ToastExamples';
import {Guideline} from '../../../components/Guideline';

const ToastDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Toast';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Toast"
                previewSlot={<ToastPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The Toast is a non-invasive message that appears at the bottom of the screen to provide
                            feedback on the outcome of an action. The Toaster is used to wrap multiple Toast components and handle positioning and spacing.
                        </p>
                    </Guideline>
                }
                exampleSlot={<ToastExamples />}
            />
        </div>
    );
};

export {ToastDocument};
