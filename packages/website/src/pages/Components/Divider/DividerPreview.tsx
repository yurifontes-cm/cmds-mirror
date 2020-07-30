import React, {useEffect, useState} from 'react';
import {Divider} from '@cmds/divider';

const DividerPreview = () => (
    <React.Fragment>
        <p>A divider appears below this paragraph.</p>
        <Divider />
        <p>It is used to separate content.</p>
    </React.Fragment>
);

export {DividerPreview};
