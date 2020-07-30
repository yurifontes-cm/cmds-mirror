import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {StatusBadgePreview} from './StatusBadgePreview';
import {StatusBadgeExamples} from './StatusBadgeExamples';
import {Guideline} from '../../../components/Guideline';

const StatusBadgeDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | StatusBadge';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="StatusBadge"
                previewSlot={<StatusBadgePreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            This component is designed to show changes from a data point that is either negative,
                            neutral or positive.
                        </p>
                    </Guideline>
                }
                exampleSlot={<StatusBadgeExamples />}
            />
        </div>
    );
};

export {StatusBadgeDocument};
