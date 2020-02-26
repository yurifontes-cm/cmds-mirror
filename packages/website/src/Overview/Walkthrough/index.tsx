import React, {lazy, Suspense} from 'react';

const DynamicLoaded = lazy(() =>
    import(
        /* webpackChunkName: "walkthrough" */
        './Walkthrough'
    )
);

function Walkthrough(props) {
    return (
        <Suspense fallback={<React.Fragment />}>
            <DynamicLoaded {...props} />
        </Suspense>
    );
}

export {Walkthrough};
