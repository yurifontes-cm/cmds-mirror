import React from 'react';
import {Link} from 'react-router-dom';
import {Spacing} from '@cmds/spacing';

const HomeContent = () => {
    return (
        <div className="c-content">
            <h1 style={{color: '#111', marginBottom: '1.5rem', fontSize: '5rem', maxWidth: '700px', fontWeight: 700, lineHeight: '1.15'}}>A foundation for teams to <span style={{color: '#989fb8'}}>create</span> consistent experiences</h1>
            <p><a className="c-preview__page-link" href="/#/getting-started">Get started</a></p>
            <Spacing topSize="small">
                <p><a className="c-preview__page-link" href="/#/browse-components">Browse components <span className="c-preview__page-link-arrow">→</span></a></p>
            </Spacing>
        </div>
    );
};

export {HomeContent};
