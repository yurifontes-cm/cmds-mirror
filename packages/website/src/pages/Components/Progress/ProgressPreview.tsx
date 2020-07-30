import React, {useEffect, useState} from 'react';
import {Progress} from '@cmds/progress';

const ProgressPreview = () => <Progress percent={50}>You have completed 3 of 6 actions</Progress>;

export {ProgressPreview};
