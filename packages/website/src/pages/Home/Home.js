import React, {useEffect} from 'react';

import './Home.css';

const Home = () => {
    useEffect(() => {
        document.title = 'CMDS Website';
    }, []);

    return (
        <div className="cmds-docs-home">
            <h1 className="cmds-docs-home__title">
                {/* A foundation for teams to <span className="cmds-docs-home__title-highlight">create</span> consistent experiences */}
                Campaign Monitor <br />
                Design <br /> System
            </h1>
        </div>
    );
};

export {Home};
