import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {StatisticPreview} from './StatisticPreview';
import {StatisticExamples} from './StatisticExamples';
import {Guideline} from '../../../components/Guideline';

const StatisticDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Statistic';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Statistic"
                previewSlot={<StatisticPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The Statistic component displays a percentage by default, which can be turned off to show a
                            whole number value instead.
                        </p>
                    </Guideline>
                }
                exampleSlot={<StatisticExamples />}
            />
        </div>
    );
};

export {StatisticDocument};
