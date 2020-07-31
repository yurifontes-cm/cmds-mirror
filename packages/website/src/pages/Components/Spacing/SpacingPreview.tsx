import React, {useEffect, useState} from 'react';
import {Spacing} from '@cmds/spacing';

const SpacingPreview = () => (
    <div className="cmds-docs-spacing-bg-outer">
        <Spacing inside="medium">
            <div className="doc-c-bg-white">
                <p>
                    Spacing is used to wrap content and apply spacing inside or outside of that content.{' '}
                    <strong>This is an example of medium-sized inside spacing.</strong> Spacing can also be used to
                    apply outside spacing to its children.
                </p>
            </div>
        </Spacing>
    </div>
);

export {SpacingPreview};
