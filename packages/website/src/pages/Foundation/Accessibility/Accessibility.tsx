import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../../components/PageHeading';

const Accessibility = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Accessibility';
    }, []);

    return (
        <div>
            <PageHeading
                title="Accessibility"
                introduction="Making our product accessible doesn't just help users with disabilities, it helps create better quality experiences."
            />
        </div>
    );
};

export {Accessibility};
