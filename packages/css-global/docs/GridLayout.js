import React from 'react';
import '../src/index.scss';

const GridLayout = () => (
    <div>
        <h3>2 Columns - main and sidebar</h3>
        <div className="cmds-grid">
            <div className="cmds-grid-8">
                Main
            </div>
            <aside className="cmds-grid-4">
                Sidebar
            </aside>
        </div>

        <h3>2 Columns - center</h3>
        <div className="cmds-grid cmds-grid--center">
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid-2">
                2 Columns
            </div>
        </div>

        <h3>2 Columns - split</h3>
        <div className="cmds-grid">
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-3 cmds-grid--split">
                3 Columns
            </div>
        </div>

        <h3>4 Columns - split</h3>
        <div className="cmds-grid">
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid-3 cmds-grid--split">
                3 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
        </div>

        <h3>3 Columns - flexible</h3>
        <div className="cmds-grid cmds-grid--fluid">
            <div>
                Auto width
            </div>
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid--split">
                Auto width with split modifier
            </div>
        </div>

        <h3>Card Grid - 6 columns</h3>
        <div className="cmds-grid cmds-grid--wrap">
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid-2">
                2 Columns
            </div>
            <div className="cmds-grid-2">
                2 Columns
            </div>
        </div>

        <h3>Card Grid - 4 columns</h3>
        <div className="cmds-grid cmds-grid--wrap">
            <div className="cmds-grid-3">
                3 Columns
            </div>
            <div className="cmds-grid-3">
                3 Columns
            </div>
            <div className="cmds-grid-3">
                3 Columns
            </div>
            <div className="cmds-grid-3">
                3 Columns
            </div>
            <div className="cmds-grid-3">
                3 Columns
            </div>
            <div className="cmds-grid-3">
                3 Columns
            </div>
            <div className="cmds-grid-3">
                3 Columns
            </div>
            <div className="cmds-grid-3">
                3 Columns
            </div>
            <div className="cmds-grid-3">
                3 Columns
            </div>
            <div className="cmds-grid-3">
                3 Columns
            </div>
            <div className="cmds-grid-3">
                3 Columns
            </div>
        </div>

        <h3>Card Grid - 3 columns</h3>
        <div className="cmds-grid cmds-grid--wrap">
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
        </div>

        <h3>Card Grid - 2 columns</h3>
        <div className="cmds-grid cmds-grid--wrap">
            <div className="cmds-grid-6">
                6 Columns
            </div>
            <div className="cmds-grid-6">
                6 Columns
            </div>
            <div className="cmds-grid-6">
                6 Columns
            </div>
            <div className="cmds-grid-6">
                6 Columns
            </div>
            <div className="cmds-grid-6">
                6 Columns
            </div>
            <div className="cmds-grid-6">
                6 Columns
            </div>
            <div className="cmds-grid-6">
                6 Columns
            </div>
            <div className="cmds-grid-6">
                6 Columns
            </div>
            <div className="cmds-grid-6">
                6 Columns
            </div>
            <div className="cmds-grid-6">
                6 Columns
            </div>
            <div className="cmds-grid-6">
                6 Columns
            </div>
        </div>

        <h3>Card Grid Fluid- 3 columns</h3>
        <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
            <div className="cmds-grid-4">
                4 Columns
            </div>
        </div>
    </div>
);

export {GridLayout};
