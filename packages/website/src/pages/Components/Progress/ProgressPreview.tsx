import React, {useEffect, useState} from 'react';
import {Button} from '@cmds/button';
import {Progress} from '@cmds/progress';

const ProgressPreview = () => (
    <Progress
        actionSlot={<Button appearance="link-secondary">Cancel</Button>}
        descriptionSlot="You have completed 3 of 6 actions"
        percentSlot="25%"
        percent={25}
    />
);

export {ProgressPreview};
