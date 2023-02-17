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
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        height="16"
                        width="16"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <path
                            d="m6 9 6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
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
        <svg
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            height="16"
            width="16"
            fill="none"
            viewBox="0 0 24 24"
        >
            <path
                d="m6 9 6 6 6-6"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
        </svg>
    </div>
</div>`}
                </pre>
            </div>
        </React.Fragment>
    );
};

export {CSSSelectExample};
