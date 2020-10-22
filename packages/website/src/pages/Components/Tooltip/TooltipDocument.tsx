import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {TooltipPreview} from './TooltipPreview';
import {TooltipExamples} from './TooltipExamples';
import {Guideline} from '../../../components/Guideline';

const TooltipDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Tooltip';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Tooltip"
                previewSlot={<TooltipPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            Tooltip content should be brief (about one sentence), and should generally only contain
                            text. Interactive content such as links or buttons should be avoided in most cases, unless
                            the Tooltip is always visible.
                        </p>
                        <p>
                            When using the TooltipPopover and implementing the hover behaviour, ensure that you use an
                            interactive element such as a <code>button</code> for the trigger, so that it remains
                            accessible. If this is not possible due to other interactive elements being used in the
                            trigger (such as an <code>input</code>), make use of
                            the <code>cmds-g-visually-hidden</code> helper class to provide helper text to assistive
                            technologies.
                        </p>
                    </Guideline>
                }
                exampleSlot={<TooltipExamples />}
            />
        </div>
    );
};

export {TooltipDocument};
