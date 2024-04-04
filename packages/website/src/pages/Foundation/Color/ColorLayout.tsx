import React from 'react';

interface ColorLayoutProps {
    children: React.ReactNode;
    marginTop?: string;
    title?: string;
    columns?: number;
}

const ColorLayout = ({children, title, columns}: ColorLayoutProps) => {
    return (
        <div className="cmds-docs-color-layout" style={{borderTop: '1px solid var(--cmds-docs-color-border-other)', paddingTop: '48px', paddingBottom: '20px', '--color-layout-columns': columns}}>
            {title ? <h2 className="cmds-docs-heading-size-large cmds-docs-color-layout__title" style={{paddingBottom: '24px'}}>{title}</h2> : null}
            <div className="cmds-docs-color-layout__grid">
                {children}
            </div>
        </div>
    )
}

export {ColorLayout};