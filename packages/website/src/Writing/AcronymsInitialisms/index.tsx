
import React, {lazy, Suspense} from 'react';

const DynamicWriting = lazy(() =>
    import(
        /* webpackChunkName: "AcronymsInitialisms" */
        './AcronymsInitialisms'
    )
);

function AcronymsInitialisms(props) {
    return (
        <Suspense fallback={<div />}>
            <DynamicWriting {...props} />
        </Suspense>
    );
}


export {AcronymsInitialisms};
