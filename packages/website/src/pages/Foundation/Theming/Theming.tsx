import React, {useEffect} from 'react';
import {PageHeading} from '../../../components/PageHeading';

const Theming = () => {

    useEffect(() => {
        document.title = 'CMDS Website | Theming';
    }, []);

    return (
        <div>
            <PageHeading
                title="Theming"
                introduction="The library can be themed via a set of pre-defined properties listed on this page."
            />
            <div style={{marginTop: '48px'}}>
            Theme!
            </div>
        </div>
    )
}

export {Theming};