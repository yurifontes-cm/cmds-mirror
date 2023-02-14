import React from 'react';

interface CSSSelectExample {
    children: React.ReactNode;
}

const CSSSelectExample = ({children}: CSSSelectExample) => {
    return (
        <React.Fragment>
            <div className="cmds-g-select">
                <label htmlFor="genre">Choose a genre</label>
                <div className="cmds-g-select__inner">
                    <select id="genre" value="placeholder">
                        <option disabled value="placeholder">Select...</option>
                        <option value="mallsoft">mallsoft</option>
                        <option value="bubblegum-pop">bubblegum pop</option>
                        <option value="math-rock">math rock</option>
                        <option value="thrash-metal">thrash metal</option>
                    </select>
                </div>
            </div>
            <div style={{marginTop: `32px`}}>
                <pre>
                    {`<div class="cmds-g-select">
    <label for="genre">Choose a genre</label>
    <div class="cmds-g-select__inner">
        <select id="genre" value="placeholder">
            <option disabled value="placeholder">Select...</option>
            <option value="mallsoft">mallsoft</option>
            <option value="bubblegum-pop">bubblegum pop</option>
            <option value="math-rock">math rock</option>
            <option value="thrash-metal">thrash metal</option>
        </select>
    </div>
</div>`}
                </pre>
            </div>
        </React.Fragment>
    );
};

export {CSSSelectExample};
