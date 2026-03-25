import React from "react";
import styles from "./addBanner.module.scss";
import CloseIcon from "@/icons/closeIcon";
import Dropicon from "@/icons/dropicon";
import Button from "@/components/button";
import OutlineButton from "@/components/outlineButton";
const Close = "/assets/icons/close.svg";
const SaveIcon = "/assets/icons/save.svg";

export default function AddBanner({
  onClose,
  onSubmit,
  fileInputRef,
  handleFileChange,
  handleDragOver,
  handleDragLeave,
  handleDrop,
  openFileDialog,
  imageFile,
  removeImage,
  isDragging,
  errors,
  isLoading,
  register,
}) {
  return (
    <div className={styles.addBannerAlignment}>
      <div className={styles.usermodal}>
        <div className={styles.modalHeader}>
          <h2>Add Banner</h2>
          <div className={styles.closeIcon} onClick={onClose}>
            <CloseIcon />
          </div>
        </div>
        <form className={styles.modalBody} onSubmit={onSubmit}>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            style={{ display: "none" }}
          />

          {/* Image Upload */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={openFileDialog}
          >
            <div className={styles.dragBox}>
              <div className={styles.text}>
                <span>Upload Banner Image (16:9 Ratio)</span>
              </div>
              <div className={styles.dragBox}>
                {imageFile ? (
                  <div className={styles.imagePreview}>
                    <img
                      src={
                        typeof imageFile === "string"
                          ? imageFile
                          : URL.createObjectURL(imageFile)
                      }
                      alt="Preview"
                    />
                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        removeImage();
                      }}
                    >
                      <CloseIcon />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className={styles.iconCenter}>
                      <Dropicon />
                    </div>
                    <h5>Drag and drop image here, or click to select</h5>
                    <p>(PNG, JPG or WEBP)</p>
                  </>
                )}
              </div>
            </div>
          </div>
          {errors?.image && (
            <div className={styles.errorMessage}>{errors.image.message}</div>
          )}

          {/* Text Fields */}
          <div className={styles.fieldGroup}>
            {/* Header Title */}
            <div>
              <label className={styles.fieldLabel}>Header Title</label>
              <input
                className={`${styles.textInput}`}
                placeholder="Enter header title"
                {...(register ? register("headerTitle") : {})}
              />
              {errors?.headerTitle && (
                <span className={styles.fieldError}>{errors.headerTitle.message}</span>
              )}
            </div>

            {/* Title */}
            <div>
              <label className={styles.fieldLabel}>Title</label>
              <input
                className={`${styles.textInput}`}
                placeholder="Enter title"
                {...(register ? register("title") : {})}
              />
              {errors?.title && (
                <span className={styles.fieldError}>{errors.title.message}</span>
              )}
            </div>

            {/* Description */}
            <div>
              <label className={styles.fieldLabel}>Description</label>
              <textarea
                className={`${styles.textArea}`}
                placeholder="Enter description"
                {...(register ? register("description") : {})}
              />
              {errors?.description && (
                <span className={styles.fieldError}>{errors.description.message}</span>
              )}
            </div>

            {/* Link */}
            <div>
              <label className={styles.fieldLabel}>Link</label>
              <input
                className={`${styles.textInput}`}
                placeholder="https://example.com"
                {...(register ? register("link") : {})}
              />
              {errors?.link && (
                <span className={styles.fieldError}>{errors.link.message}</span>
              )}
            </div>
          </div>

          <div className={styles.buttonRightAlignment}>
            <OutlineButton text="Cancel" icon={Close} onClick={onClose} />
            <Button type="submit" text="Save Banner" icon={SaveIcon} disabled={isLoading} />
          </div>
        </form>
      </div>
    </div>
  );
}
