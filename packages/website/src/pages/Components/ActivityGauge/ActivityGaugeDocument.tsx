import React from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {ActivityGaugePreview} from './ActivityGaugePreview';
import {ActivityGaugeExamples} from './ActivityGaugeExamples';
import {Guideline} from '../../../components/Guideline';

const ActivityGaugeDocument = ({routeProps}: any) => {
    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="ActivityGauge"
                previewSlot={<ActivityGaugePreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>The ActivityGuide's purpose is to compare two data points.</p>
                    </Guideline>
                }
                exampleSlot={<ActivityGaugeExamples />}
            />
        </div>
    );
};

export {ActivityGaugeDocument};
