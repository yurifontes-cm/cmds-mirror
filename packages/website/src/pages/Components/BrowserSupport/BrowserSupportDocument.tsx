import React, {useEffect} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import { BrowserSupportPreview} from './BrowserSupportPreview';
import { BrowserSupportExamples} from './BrowserSupportExamples';
import {Guideline} from '../../../components/Guideline';

export const BrowserSupportDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | BrowserSupport';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="BrowserSupport"
                previewSlot={<BrowserSupportPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                           This exists to detect if a browser isn't new enough to support our feature sets, and provide messaging to lead customers to our browser support policy to help them choose a better browser.
                        </p>
                    </Guideline>
                }
                exampleSlot={<BrowserSupportExamples />}
            />
        </div>
    );
};
