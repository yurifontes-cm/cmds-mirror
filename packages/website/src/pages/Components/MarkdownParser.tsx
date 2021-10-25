import React from 'react';
import ReactMarkdown from 'react-markdown';
import {ContentErrorBoundary} from '../../components/ContentErrorBoundary';

interface MarkdownParserProps {
    data: any;
    className?: string;
}
const MarkdownParser = ({data, className}: MarkdownParserProps) => {
    return <ContentErrorBoundary><ReactMarkdown className={className} source={data || ''} /></ContentErrorBoundary>
}

export {MarkdownParser};