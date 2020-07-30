import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {InlineDialogPreview} from './InlineDialogPreview';
import {InlineDialogExamples} from './InlineDialogExamples';
import {Guideline} from '../../../components/Guideline';

const InlineDialogDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | InlineDialog';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="InlineDialog"
                previewSlot={<InlineDialogPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The Inline Dialog is a user triggered popup which can contain anything except menu items and
                            contains focus behaviour and keyboard interactions for closing. For menu items, use
                            OverflowMenu.
                        </p>
                    </Guideline>
                }
                exampleSlot={<InlineDialogExamples />}
            />
        </div>
    );
};

export {InlineDialogDocument};
