import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { ChartLegend } from '../src/index.js';
import '@cm-utils/polyfills';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const examples = [
    {
        name: 'Default',
        component: () => (
            <ChartLegend
                data={[
                    {
                        displayValue: 'Item 1',
                        id: 'a',
                        shade: '100'
                    },
                    {
                        displayValue: 'Item 2',
                        id: 'b',
                        shade: '300'
                    },
                    {
                        displayValue: 'Item 3',
                        id: 'c',
                        shade: '500'
                    },
                    {
                        displayValue: 'Item 4',
                        id: 'd',
                        shade: '700'
                    },
                    {
                        displayValue: 'Item 5',
                        id: 'e',
                        shade: '900'
                    }
                ]}
            />
        )
    },
    {
        name: 'Stacked',
        component: () => (
            <ChartLegend
                data={[
                    {
                        displayValue: 'Item 1',
                        id: 'a',
                        shade: '100'
                    },
                    {
                        displayValue: 'Item 2',
                        id: 'b',
                        shade: '300'
                    },
                    {
                        displayValue: 'Item 3',
                        id: 'c',
                        shade: '500'
                    },
                    {
                        displayValue: 'Item 4',
                        id: 'd',
                        shade: '700'
                    },
                    {
                        displayValue: 'Item 5',
                        id: 'e',
                        shade: '900'
                    }
                ]}
                isStacked={true}
            />
        )
    }
];

export { Preview };
