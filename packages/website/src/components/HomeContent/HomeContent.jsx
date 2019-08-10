import React from 'react';
import {Link} from 'react-router-dom';

const HomeContent = () => {
    return (
        <div className="doc-o-content">
            <div className="doc-o-container doc-o-paragraph">
                <h1 style={{color: '#111', marginBottom: '1.5rem', fontSize: '5rem', maxWidth: '700px', fontWeight: 700, lineHeight: '1.15'}}>A foundation for teams to <span style={{color: '#989fb8'}}>create</span> consistent experiences</h1>
                <Link style={{textDecoration: 'none', color: '#2a53c9',fontSize: '1.5rem'}} to="/getting-started">Get started <span>→</span></Link>
            </div>
        </div>
    );
};

export {HomeContent};
