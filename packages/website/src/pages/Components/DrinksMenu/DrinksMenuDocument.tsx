import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {DrinksMenuPreview} from './DrinksMenuPreview';
import {DrinksMenuExamples} from './DrinksMenuExamples';
import {Guideline} from '../../../components/Guideline';

const DrinksMenuDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | DrinksMenu';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="DrinksMenu"
                previewSlot={<DrinksMenuPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>A Drinks menu must have at least one panel. The primary panel is the panel that is visible when first opening the Drinks menu. Secondary panels can be linked to from the first panel, or from an action at the top of the first panel. Secondary panels always have a “back” button to return to the primary panel.</p>
                        <p>The Drinks menu can have items that link to external areas.</p>
                    </Guideline>
                }
                exampleSlot={<DrinksMenuExamples />}
            />
        </div>
    );
};

export {DrinksMenuDocument};
