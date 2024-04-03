import React, {useEffect, useState} from 'react';
import {HashRouter as Router, Route, Switch, useParams, useLocation, useHistory, useRouteMatch} from 'react-router-dom';
import './Stage.css';

interface Stage {
    children: React.ReactNode;
}

const Stage = ({children}: Stage) => {

    const location = useLocation();

    return (
        <div className="cmds-docs-stage" key={location.pathname}>
            <div className="cmds-docs-stage__inner">{children}</div>
        </div>
    );
};

export {Stage};
