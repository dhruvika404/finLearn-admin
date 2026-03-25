"use client";
import React from "react";
import styles from "./addInstructor.module.scss";
import CloseIcon from "@/icons/closeIcon";
import Input from "@/components/input";
import Button from "@/components/button";
import { ImageUpload } from "@/components/image-upload";

const SaveIcon = "/assets/icons/save.svg";

export default function AddInstructor({
  onClose,
  isEditMode,
  form,
  onSubmit,
  handleImageChange,
  isLoading,
  isOpen,
}) {
  const { register, formState: { errors }, watch, setValue } = form;

  // Ensure image is correctly picked up from form values
  const currentImage = watch("image");

  return (
    <div className={styles.addInstructorModalWrapper}>
      <div className={styles.addInstructorModal}>
        <div className={styles.modalHeader}>
          <h2>{isEditMode ? "Edit Instructor" : "Add Instructor"}</h2>
          <div className={styles.closeIcon} onClick={onClose}>
            <CloseIcon />
          </div>
        </div>
        <form
          className={styles.modalBody}
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <div className={styles.twoCol}>
            <Input
              label="Instructor Name"
              {...register("name", {
                setValueAs: (value) => value?.trimStart(),
                onChange: (e) => (e.target.value = e.target.value.trimStart()),
              })}
              placeholder="Enter full name"
              error={errors.name?.message}
              bglight
              leftSpaceRemove
            />           
          </div>         

          <div className={styles.formGroup}>
            <label>Bio</label>
            <textarea
              className={`${styles.textarea} ${errors.bio ? styles.error : ""}`}
              placeholder="Write instructor bio here..."
              {...register("bio")}
              rows={5}
            />
            {errors.bio && (
              <span className={styles.error}>
                {errors.bio.message}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label>Profile Image</label>
            <ImageUpload
              name="image"
              id="instructorImage"
              onChange={handleImageChange}
              initialImage={currentImage}
            />
            {errors.image && (
              <span className={styles.error}>
                {errors.image.message}
              </span>
            )}
          </div>

          <div className={styles.saveButton}>
            <Button
              type="submit"
              text={isEditMode ? "Update" : "Save"}
              icon={SaveIcon}
              disabled={isLoading}
            />
          </div>
        </form>
      </div>
    </div>
  );
}
