import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {ColorpickerPreview} from './ColorpickerPreview';
import {ColorpickerExamples} from './ColorpickerExamples';
import {Guideline} from '../../../components/Guideline';

const ColorpickerDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Colorpicker';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Colorpicker"
                previewSlot={<ColorpickerPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The Colorpicker allows you to select a color, and will give the user feedback in form of a
                            hex code and color swatch.
                        </p>
                    </Guideline>
                }
                exampleSlot={<ColorpickerExamples />}
            />
        </div>
    );
};

export {ColorpickerDocument};
