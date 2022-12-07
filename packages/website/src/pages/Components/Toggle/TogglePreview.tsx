import React, {useState} from 'react';
import {Toggle} from '@cmds/toggle';

const TogglePreview = () => {
    const [previewToggleState, setPreviewToggleState] = useState(false);

    return (
        <React.Fragment>
            <Toggle
                name="preview"
                hideLabel={true}
                id="toggle-preview"
                label="Working toggle"
                onChange={(event) => {
                    setPreviewToggleState(event.currentTarget.checked);
                }}
                checked={previewToggleState}
            />
        </React.Fragment>
    );
};

export {TogglePreview};
