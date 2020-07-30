import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {SpinnerPreview} from './SpinnerPreview';
import {SpinnerExamples} from './SpinnerExamples';
import {Guideline} from '../../../components/Guideline';

const SpinnerDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Spinner';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Spinner"
                previewSlot={<SpinnerPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The Spinner component is used for the loading state of full pages or of large areas of a
                            page (e.g. the content area beneath a header).
                        </p>

                        <p>For loading states for small areas of text-based UI, use SkeletonLoader instead.</p>

                        <p>For displaying progress of an action or flow, use Progress instead.</p>
                    </Guideline>
                }
                exampleSlot={<SpinnerExamples />}
            />
        </div>
    );
};

export {SpinnerDocument};
