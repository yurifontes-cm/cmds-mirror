import React, {Component} from 'react';
import {Box} from '@cmds/box';
import {Spacing} from '@cmds/spacing';

const BoxPreview = () => (
    <React.Fragment>
        <Box>
            <Spacing
                childrenSize="base"
                insideHorizontalSize="medium"
                insideVerticalSize="medium"
            >
                <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
                <p style={{marginBottom: '0'}}>To complete the sign-up process, click the link in the email we sent you.</p>
            </Spacing>
        </Box>
    </React.Fragment>
);

export {BoxPreview};
