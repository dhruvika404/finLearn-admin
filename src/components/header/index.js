import React from 'react'
import styles from './header.module.scss';
import CommonSearch from '../commonSearch';
export default function Header() {
    return (
        <header className={styles.userheader}>
            <div className={styles.title}>
                <h2>
                    My Courses
                </h2>
            </div>
            <div className={styles.searchwidth}>
                <CommonSearch lightbg widthfull={true} placeholder='Search Courses, Authors, Blogs' />
            </div>

        </header>
    )
}
