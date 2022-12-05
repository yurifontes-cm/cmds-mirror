import React, {useEffect} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {ActivityGaugePreview} from './ActivityGaugePreview';
import {ActivityGaugeExamples} from './ActivityGaugeExamples';
import {Guideline} from '../../../components/Guideline';

const ActivityGaugeDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | ActivityGauge';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="ActivityGauge"
                previewSlot={<ActivityGaugePreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The ActivityGauge's purpose is to compare two percentile data points and show the difference
                            between them. On hover of the rings it will show the actual number connected to the
                            percentile.
                        </p>
                        <p>ActivityGauge will not perform calculations for you to give flexibility to the consumer.</p>
                    </Guideline>
                }
                exampleSlot={<ActivityGaugeExamples />}
            />
        </div>
    );
};

export {ActivityGaugeDocument};
