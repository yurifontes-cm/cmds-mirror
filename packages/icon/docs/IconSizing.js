import React from 'react';
import {CloseCircleIcon} from '../src';
const IconSizing = () => (
    <div style={{display: 'flex', justifyContent: 'space-evenly'}}>
        <div>
            <div>8</div>
            <div>
                <CloseCircleIcon size="8" />
            </div>
        </div>
        <div>
            <div>16</div>
            <div>
                <CloseCircleIcon size="16" />
            </div>
        </div>
        <div>
            <div>24</div>
            <div>
                <CloseCircleIcon size="24" />
            </div>
        </div>
        <div>
            <div>32</div>
            <div>
                <CloseCircleIcon size="32" />
            </div>
        </div>
        <div>
            <div>64</div>
            <div>
                <CloseCircleIcon size="64" />
            </div>
        </div>
    </div>
);

export {IconSizing};
