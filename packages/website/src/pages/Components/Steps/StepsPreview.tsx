import React, {useEffect, useState} from 'react';
import {Steps} from '@cmds/steps';

const StepsPreview = () => (
    <React.Fragment>
        <Steps step={1} status="completed" title="Your domain">
            <div>@ripcurl.com.au</div>
        </Steps>
        <Steps step={2} status="active" title="DNS settings">
            <p>You (or someone else) will need access to your domain's DNS host to complete this.</p>
        </Steps>
        <Steps step={3} status="inactive" title="Confirmation" />
    </React.Fragment>
);

export {StepsPreview};
