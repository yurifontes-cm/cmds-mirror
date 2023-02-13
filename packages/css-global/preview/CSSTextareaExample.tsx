import React from 'react';

interface CSSTextareaExample {
    children: React.ReactNode;
}

const CSSTextareaExample = ({children}: CSSTextareaExample) => {
    return (
        <React.Fragment>
            <div className="cmds-g-textarea">
                <label htmlFor="holiday">Describe your ideal holiday</label>
                <textarea id="holiday" placeholder="Island in the sun" />
            </div>
            <div style={{marginTop: `32px`}}>
                <pre>
                    {`<div class="cmds-g-textarea">
    <label for="holiday">Describe your ideal holiday</label>
    <textarea id="holiday" placeholder="Island in the sun" />
</div>`}
                </pre>
            </div>
        </React.Fragment>
    );
};

export {CSSTextareaExample};
