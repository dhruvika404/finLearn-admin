import React from 'react'
import styles from './commonSearch.module.scss';
import SearchIcon from '@/icons/searchIcon';
import classNames from 'classnames';
export default function CommonSearch({ placeholder, widthfull, lightbg }) {
    return (
        <div className={classNames(styles.commonSearch, widthfull ? styles.widthfull : "", lightbg ? styles.lightbg : "")}>
            <input type="text" placeholder={placeholder} />
            <div className={styles.icon}>
                <SearchIcon />
            </div>
        </div>
    )
}
