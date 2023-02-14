import React from 'react';

interface CSSRadioExample {
    children: React.ReactNode;
}

const CSSRadioExample = ({children}: CSSRadioExample) => {
    return (
        <React.Fragment>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-radio">
                    <input type="radio" name="ui-servo" id="chris" />
                    <label htmlFor="chris">Chris</label>
                </div>
            </div>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-radio">
                    <input type="radio" name="ui-servo" id="georgie" />
                    <label htmlFor="georgie">Georgie</label>
                </div>
            </div>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-radio">
                    <input type="radio" name="ui-servo" id="sam" />
                    <label htmlFor="sam">Sam</label>
                </div>
            </div>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-radio">
                    <input type="radio" name="ui-servo" id="ryan" />
                    <label htmlFor="ryan">Ryan</label>
                </div>
            </div>
            <div style={{marginTop: `32px`}}>
                <pre>
                    {`<div class="cmds-g-radio">
    <input type="radio" name="ui-servo" id="chris" />
    <label for="chris">Chris</label>
</div>
<div class="cmds-g-radio">
    <input type="radio" name="ui-servo" id="ryan" />
    <label for="ryan">Ryan</label>
</div>
`}
                </pre>
            </div>
        </React.Fragment>
    );
};

export {CSSRadioExample};
