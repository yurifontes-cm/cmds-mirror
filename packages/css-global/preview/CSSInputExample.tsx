import React from 'react';

interface CSSInputExample {
    children: React.ReactNode;
}

const CSSInputExample = ({children}: CSSInputExample) => {
    return (
        <React.Fragment>
            <div className="cmds-g-input">
                <label htmlFor="my-name">Name</label>
                <input id="my-name" placeholder="Billy Corgan" />
            </div>
            <div style={{marginTop: `32px`}}>
                <pre>
                    {`<div class="cmds-g-input">
    <label for="my-name">Name</label>
    <input id="my-name" placeholder="Billy Corgan" />
</div>`}
                </pre>
            </div>
        </React.Fragment>
    );
};

export {CSSInputExample};
