
import React from 'react';

// eslint-disable-next-line max-len
const closeSVGPath =
    // eslint-disable-next-line max-len
    'M12 10.586L6.707 5.293a1 1 0 0 0-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 0 0 1.414 1.414L12 13.414l5.293 5.293a1 1 0 0 0 1.414-1.414L13.414 12l5.293-5.293a1 1 0 1 0-1.414-1.414L12 10.586z';

const LargeCloseIcon = () => {
    return (
        <svg focusable="false" height="24" role="presentation" viewBox="0 0 24 24" width="24">
            <path d={closeSVGPath} fill="currentColor" />
        </svg>
    )
}

export {LargeCloseIcon};