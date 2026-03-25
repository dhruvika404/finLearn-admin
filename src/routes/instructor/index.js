import React from "react";
import styles from "./instructor.module.scss";
import InstructorTable from "./instructorTable";

export default function Instructor() {
  return (
    <div className={styles.instructorContainer}>
      <InstructorTable />
    </div>
  );
}
