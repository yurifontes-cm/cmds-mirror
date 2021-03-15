import React, {useEffect, useState} from 'react';
import { BrowserSupport } from '@cmds/browser-support';

export const BrowserSupportPreview = () => (
    <React.Fragment>
        <BrowserSupport featureTests={[false]} />
    </React.Fragment>
);

