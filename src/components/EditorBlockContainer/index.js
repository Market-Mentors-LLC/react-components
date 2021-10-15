import React from 'react';
import styles from './styles.module.css';
import { MMLogo } from './../../../build/MMLogo.js';

export const EditorBlockContainer = ( props ) => {
    const {
        blockName,
        blockProps,
        blockSettings,
        children
    } = props;
    return <div {...blockProps} >
        <div className={styles['editor-block-header']} >
            <MMLogo width={'24px'} />
            <strong>{blockName}</strong>
            {blockSettings}
        </div>
        <div className={styles['editor-block-content']}>
            {children}
        </div>
    </div>;
};