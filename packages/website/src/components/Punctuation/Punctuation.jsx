import React, {PureComponent} from 'react';

class Punctuation extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container">
                    <h1 className="doc-h1">Punctuation</h1>
                    <p>To be put together by the Technical Writing team.</p>
                </div>
            </div>
        );
    }
}

export {Punctuation};
