import React from 'react';

interface CSSToggleExample {
    children: React.ReactNode;
}

const CSSToggleExample = ({children}: CSSToggleExample) => {
    return (
        <React.Fragment>
            <div className="cmds-g-toggle">
                <label htmlFor="dark-mode">
                    <input type="checkbox" name="theme" id="dark-mode" />
                    <span className="cmds-g-toggle__track" />
                    <span className="cmds-g-toggle__label">Dark mode</span>
                </label>
            </div>
            <div style={{marginTop: `32px`}}>
                <pre>
                    {`<div class="cmds-g-toggle">
    <label for="dark-mode">
        <input type="checkbox" name="theme" id="dark-mode" />
        <span class="cmds-g-toggle__track" />
        <span class="cmds-g-toggle__label">Dark mode</span>
    </label>
</div>`}
                </pre>
            </div>
        </React.Fragment>
    );
};

export {CSSToggleExample};
