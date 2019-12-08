import React, {lazy, Suspense} from 'react';

const DynamicContent = lazy(() =>
    import(
        /* webpackChunkName: "content" */
        './Content'
    )
);

function Content(props) {
    return (
        <Suspense fallback={<React.Fragment />}>
            <DynamicContent {...props} />
        </Suspense>
    );
}

export {Content};