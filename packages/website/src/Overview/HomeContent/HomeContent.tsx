import React, {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {Spacing} from '@cmds/spacing';

const HomeContent = () => {
    useEffect(() => {
        document.title = `✉️ CMDS Website`;
    }, []);

    return (
        <div className="c-content">
            <h1 style={{color: '#111', marginBottom: '1.5rem', fontSize: '5rem', maxWidth: '700px', fontWeight: 700, lineHeight: '1.15'}}>A foundation for teams to <span style={{color: '#989fb8'}}>create</span> consistent experiences</h1>
            <p><a className="c-preview__page-link" href="/#/walkthrough/getting-started">Get started</a></p>
            <Spacing top="small">
                <p><a className="c-preview__page-link" href="/#/browse">Browse <span className="c-preview__page-link-arrow">→</span></a></p>
            </Spacing>
        </div>
    );
};

export {HomeContent};
