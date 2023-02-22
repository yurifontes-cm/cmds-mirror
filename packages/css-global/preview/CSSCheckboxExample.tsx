import React from 'react';

interface CSSCheckboxExample {
    children: React.ReactNode;
}

const CSSCheckboxExample = ({children}: CSSCheckboxExample) => {
    return (
        <React.Fragment>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-checkbox">
                    <input type="checkbox" name="food" id="sandwich" />
                    <label htmlFor="sandwich">Sandwich</label>
                </div>
            </div>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-checkbox">
                    <input type="checkbox" name="food" id="pizza" />
                    <label htmlFor="pizza">Pizza</label>
                </div>
            </div>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-checkbox">
                    <input type="checkbox" name="food" id="pasta" />
                    <label htmlFor="pasta">Pasta</label>
                </div>
            </div>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-checkbox">
                    <input type="checkbox" name="food" id="pie" />
                    <label htmlFor="pie">Pie</label>
                </div>
            </div>
            <div style={{marginTop: `32px`}}>
                <pre>
                    {`<div class="cmds-g-checkbox">
    <input type="checkbox" name="food" id="sandwich" />
    <label for="sandwich">Sandwich</label>
</div>
<div class="cmds-g-checkbox">
    <input type="checkbox" name="food" id="pizza" />
    <label for="pizza">Pizza</label>
</div>`}
                </pre>
            </div>
        </React.Fragment>
    );
};

export {CSSCheckboxExample};
