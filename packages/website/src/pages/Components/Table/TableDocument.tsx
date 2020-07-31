import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {TablePreview} from './TablePreview';
import {TableExamples} from './TableExamples';
import {Guideline} from '../../../components/Guideline';

const TableDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Table';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Table"
                previewSlot={<TablePreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            A Table is most commonly used to display data, which can be in the form of text, links, and
                            icons. The icons may perform actions when clicked, or open an Overflow menu. The Table
                            should never contain images.
                        </p>
                        <p>x-compact density is our default for any data/action based table.</p>
                    </Guideline>
                }
                exampleSlot={<TableExamples />}
            />
        </div>
    );
};

export {TableDocument};
