import React from 'react';

interface CSSFileInputExample {
    children: React.ReactNode;
}

const CSSFileInputExample = ({children}: CSSFileInputExample) => {
    return (
        <React.Fragment>
            <div className="cmds-g-file-input">
                <label htmlFor="my-file">Zip file</label>
                <div className="cmds-g-file-input__inner">
                    <input id="my-file" type="file" />
                    <div className="cmds-g-file-input__visual">
                        <span className="cmds-g-file-input__visual-file-name">Select a file or drop it here</span>
                        <span className="cmds-g-file-input__visual-button">Upload</span>
                    </div>
                </div>
            </div>
            <div style={{marginTop: `32px`}}>
                <pre style={{whiteSpace: 'pre-wrap'}}>
                    {`<div class="cmds-g-file-input">
    <label for="my-file">Zip file</label>
    <div class="cmds-g-file-input__inner">
        <input id="my-file" type="file" />
        <div class="cmds-g-file-input__visual">
            <span class="cmds-g-file-input__visual-file-name">Select a file or drop it here</span>
            <span class="cmds-g-file-input__visual-button">Upload</span>
        </div>
    </div>
</div>`}
                </pre>
            </div>
        </React.Fragment>
    );
};

export {CSSFileInputExample};
