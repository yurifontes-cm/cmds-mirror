import React, {useEffect, useState} from 'react';

const CopyIcon = () => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            role="img"
            aria-labelledby="title"
            viewBox="1 1 22 22">
            <title id="title">Copy code</title>
            <path role="presentation" d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
            <rect role="presentation" x="8" y="2" width="8" height="4" rx="1" ry="1" />
        </svg>
    );
};

export {CopyIcon};
