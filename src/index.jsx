import React from 'react';
import { render } from 'react-dom';
import { EditorBlockContainer } from './components/EditorBlockContainer/index.js';
import { BlockSettingsContainer } from './components/BlockSettingsContainer/index.js';
import * as Icons from './components/Icon/index.js';
import { ToggleControl } from './components/ToggleControl';
import { useState } from 'react';

import { MMLogo } from './../build/MMLogo';



const EditorBlock = ( props ) => {
    const { children } = props;
    const [active, setActive] = useState( false );
    const toggleSettings = () => {
        setActive( !active );
    };

    const blockSettings = <BlockSettingsContainer onClick={toggleSettings} active={active} >
        <div>TEST!</div>
        <ToggleControl
            tag={'test'}
            initialState={true}
            onChange={( x ) => { console.log( x ); }}
        />
    </BlockSettingsContainer>;

    return <EditorBlockContainer blockName={'TEST'} blockSettings={blockSettings} >
        <div>TESTTESTTEST!DIVTEST</div>
        <Icons.Icons8CloudLightning color={'#11d'} />
    </EditorBlockContainer>;
};

const EditorBlock2 = ( props ) => {
    const { children } = props;
    const [active, setActive] = useState( false );
    const toggleSettings = () => {
        setActive( !active );
    };

    const blockSettings = <BlockSettingsContainer onClick={toggleSettings} active={active} >
        <div>TEST!</div>
        <ToggleControl
            tag={'test2'}
            initialState={true}
            onChange={( x ) => { console.log( x ); }}
        />
    </BlockSettingsContainer>;

    return <EditorBlockContainer blockName={'TEST'} blockSettings={blockSettings} >
        <div>TESTTESTTEST!DIVTEST</div>
        <Icons.Icons8CloudLightning color={'#11d'} />
    </EditorBlockContainer>;
};

class Main extends React.Component {
    constructor( props ) {
        super( props );
    }
    render () {
        const { children } = this.props;
        return <main>
            {children}
        </main>;
    }
}

render( <Main>
    <EditorBlock />
    <EditorBlock2 />
    <MMLogo />
</Main>, document.getElementById( 'root' ) );
