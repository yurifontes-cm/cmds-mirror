import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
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

                        <p className="cmds-docs-styled-links">For loading states for small areas of text-based UI, use <Link to="/components/skeleton-loader">SkeletonLoader</Link> instead.</p>

                        <p className="cmds-docs-styled-links">For displaying progress of an action or flow, use <Link to="/components/progress">Progress</Link> instead.</p>
                    </Guideline>
                }
                exampleSlot={<SpinnerExamples />}
            />
        </div>
    );
};

export {SpinnerDocument};
