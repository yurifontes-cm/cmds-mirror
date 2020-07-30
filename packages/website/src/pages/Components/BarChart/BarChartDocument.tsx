import React from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {BarChartPreview} from './BarChartPreview';
import {BarChartExamples} from './BarChartExamples';
import {Guideline} from '../../../components/Guideline';

const BarChartDocument = ({routeProps}: any) => {
    return (
        <div>
            <ComponentDoc 
routeProps={routeProps}
                name="BarChart" 
                previewSlot={<BarChartPreview />} 
                guideSlot={<Guideline title="Guidelines">
                    <p>The Bar Chart is for comparing multiple data points.</p>
                </Guideline>}
                exampleSlot={<BarChartExamples />}
            />
        </div>
    )
}

export {BarChartDocument};
