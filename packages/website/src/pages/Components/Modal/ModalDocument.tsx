import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {ModalPreview} from './ModalPreview';
import {ModalExamples} from './ModalExamples';
import {Guideline} from '../../../components/Guideline';

const ModalDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Modal';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Modal"
                previewSlot={<ModalPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The Modal can be built with different sizes and anatomy to best fit the amount of content
                            you have. It should never completely cover the screen it belongs to.
                        </p>
                        <p>
                            The Modal must be triggered by user interaction, but should never be triggered from another
                            modal – a modal should never appear inside of another modal.
                        </p>
                    </Guideline>
                }
                exampleSlot={<ModalExamples />}
            />
        </div>
    );
};

export {ModalDocument};
