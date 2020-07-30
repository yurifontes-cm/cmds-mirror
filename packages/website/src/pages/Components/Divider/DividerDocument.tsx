import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {DividerPreview} from './DividerPreview';
import {DividerExamples} from './DividerExamples';
import {Guideline} from '../../../components/Guideline';

const DividerDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Divider';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Divider"
                previewSlot={<DividerPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            A Divider should be used when related content on the same page or in the same area needs to
                            be separated. The Divider is not a border to be applied under elements – the separation
                            between the content above and below it should be clear and distinct.
                        </p>
                    </Guideline>
                }
                exampleSlot={<DividerExamples />}
            />
        </div>
    );
};

export {DividerDocument};
