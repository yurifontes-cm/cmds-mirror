import React from 'react';

interface ColorLayoutProps {
    children: React.ReactNode;
    gridTemplateColumns: string;
    marginTop?: string;
}

const ColorLayout = ({children, gridTemplateColumns, marginTop = '48px'}: ColorLayoutProps) => {
    return (
        <div style={{display: 'grid', gridTemplateColumns, gridGap: '0.5rem', marginTop, borderTop: '1px solid var(--cmds-docs-color-border-other)', paddingTop: '48px', paddingBottom: '20px'}}>
            {children}
        </div>
    )
}

export {ColorLayout};