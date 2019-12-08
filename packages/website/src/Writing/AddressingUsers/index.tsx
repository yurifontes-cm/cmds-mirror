
import React, {lazy, Suspense} from 'react';

const DynamicWriting = lazy(() =>
    import(
        /* webpackChunkName: "AddressingUsers" */
        './AddressingUsers'
    )
);

function AddressingUsers(props) {
    return (
        <Suspense fallback={<div />}>
            <DynamicWriting {...props} />
        </Suspense>
    );
}


export {AddressingUsers};

