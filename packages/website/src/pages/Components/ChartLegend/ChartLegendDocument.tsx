import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {ChartLegendPreview} from './ChartLegendPreview';
import {ChartLegendExamples} from './ChartLegendExamples';
import {Guideline} from '../../../components/Guideline';

const ChartLegendDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | ChartLegend';
    }, []);
    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="ChartLegend"
                previewSlot={<ChartLegendPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>The ChartLegend is designed to provide additional information to visualisation data.</p>
                    </Guideline>
                }
                exampleSlot={<ChartLegendExamples />}
            />
        </div>
    );
};

export {ChartLegendDocument};
