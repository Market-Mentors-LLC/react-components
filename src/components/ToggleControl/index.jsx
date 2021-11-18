import React, { useState } from 'react';
import styles from './styles.module.css';
import { kebabCase } from 'lodash';
import _uniqueId from 'lodash/uniqueId';

export const ToggleControl = ( props ) => {
    const {
        tag,
        initialState,
        onChange
    } = props;

    const [state, setstate] = useState( initialState );

    const onCheckedChange = () => {
        setstate( !state );
        onChange( !state );
    };

    const [id] = useState( _uniqueId( `${kebabCase( tag )}-toggle-` ) );

    return <div className={styles.toggleControl} >
        <div className={styles.slideBox}>
            <input
                type="checkbox"
                id={id}
                name={tag}
                value={tag}
                checked={state}
                onChange={onCheckedChange}
            />
            <label htmlFor={id}></label>
        </div>
        <span className="control-label">{tag}</span>
    </div>;
};