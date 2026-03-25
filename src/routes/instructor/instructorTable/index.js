"use client";
import React, { useState, useEffect } from "react";
import styles from "./instructorTable.module.scss";
import PagePagination from "@/components/pagePagination";
import UserHeader from "@/components/userHeader";
import { useForm } from "react-hook-form";
import { getAllInstructors, deleteInstructor, createInstructor, updateInstructor } from "@/api/instructor";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import EditIcon from "../../../../public/assets/icons/Edit.svg";
import DeleteIcon from "../../../../public/assets/icons/Delete.svg";
import Dropdown from "@/components/dropdown";
import AddInstructor from "../addInstructor";
import { toast } from "sonner";
import DeleteInstructor from "../deleteInstructor";
import NoDataFound from "@/components/noDataFound";
import CommonLoader from "@/components/commonLoader";

const PlusIcon = "/assets/icons/plus.svg";

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return `${day}/${month}/${year}, ${hours}:${minutes}:${seconds}`;
};

const instructorFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  bio: z.string().min(10, "Bio must be at least 10 characters"),
  image: z.any().optional(),
});

export default function InstructorTable() {
  const [instructors, setInstructors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage] = useState(10);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingInstructor, setEditingInstructor] = useState(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [instructorToDelete, setInstructorToDelete] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: zodResolver(instructorFormSchema),
    defaultValues: {
      name: "",
      bio: "",
      image: null,
    },
  });

  const fetchInstructors = async () => {
    try {
      setIsLoading(true);
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        search: debouncedSearch,
      };

      const response = await getAllInstructors(params);
      setInstructors(response?.payload?.data || []);
      setTotalItems(response?.payload?.count || 0);
      setTotalPages(Math.ceil((response?.payload?.count || 1) / itemsPerPage));
    } catch (error) {
      console.error("Error fetching instructors:", error);
      toast.error("Failed to load instructors");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    fetchInstructors();
  }, [currentPage, debouncedSearch]);

  const handleEdit = (instructor) => {
    setIsEditMode(true);
    setEditingInstructor(instructor);
    form.reset({
      name: instructor?.name || "",
      bio: instructor?.bio || "",
      image: instructor?.image || null,
    });
    setIsAddOpen(true);
  };

  const handleDeleteClick = (instructor) => {
    setInstructorToDelete(instructor);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!instructorToDelete) return;
    try {
      setIsSubmitting(true);
      await deleteInstructor(instructorToDelete?._id);
      toast.success("Instructor deleted successfully");
      setIsDeleteDialogOpen(false);
      setInstructorToDelete(null);
      await fetchInstructors();
    } catch (error) {
      console.error("Error deleting instructor:", error);
      toast.error("Failed to delete instructor");
    } finally {
      setIsSubmitting(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      const formData = new FormData();

      if (isEditMode && editingInstructor) {
        let hasChanges = false;
        
        // Only append changed fields
        if (data.name !== editingInstructor.name) {
          formData.append("name", data.name);
          hasChanges = true;
        }
        if (data.bio !== editingInstructor.bio) {
          formData.append("bio", data.bio);
          hasChanges = true;
        }
        if (imageFile) {
          formData.append("image", imageFile);
          hasChanges = true;
        }

        if (!hasChanges) {
          toast.info("No changes detected");
          setIsAddOpen(false);
          setIsSubmitting(false);
          return;
        }

        await updateInstructor(editingInstructor._id, formData);
        toast.success("Instructor updated successfully");
      } else {
        // Create mode: all fields required
        if (!imageFile) {
          toast.error("Please upload an instructor image");
          setIsSubmitting(false);
          return;
        }
        
        formData.append("name", data.name);
        formData.append("bio", data.bio);
        formData.append("image", imageFile);

        await createInstructor(formData);
        toast.success("Instructor created successfully");
      }

      setIsAddOpen(false);
      form.reset();
      setImageFile(null);
      setIsEditMode(false);
      setEditingInstructor(null);
      await fetchInstructors();
    } catch (error) {
      console.error("Error saving instructor:", error);
      toast.error(error.response?.data?.message || "Failed to save instructor");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageChange = (file) => {
    setImageFile(file);
    form.setValue("image", file);
  };

  const handleAction = (action, instructor) => {
    if (action === "edit") handleEdit(instructor);
    if (action === "delete") handleDeleteClick(instructor);
  };

  const actions = [
    { key: "edit", label: "Edit", icon: EditIcon },
    { key: "delete", label: "Delete", icon: DeleteIcon },
  ];

  return (
    <>
      <UserHeader
        HeaderText="Instructors"
        DescriptionText="View and manage all course instructors"
        placeholder="Search Instructors"
        buttonText="Add Instructor"
        onClick={() => {
          setIsAddOpen(true);
          form.reset();
          setIsEditMode(false);
          setEditingInstructor(null);
          setImageFile(null);
        }}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value.trimStart())}
        icon={PlusIcon}
      />
      <div className={styles.instructorTableAlignment}>
        {isLoading && instructors.length === 0 ? (
          <CommonLoader />
        ) : (
          <>
            <div className={styles.tableUi}>
              <table>
                <thead>
                  <tr>
                    <th>Sr no.</th>
                    <th>Image</th>
                    <th>Name</th>
                                    <th>Date Created</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {instructors.length > 0 ? (
                    instructors.map((instructor, index) => (
                      <tr key={instructor?._id}>
                        <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                        <td>
                          {instructor?.image ? (
                            <img
                              src={instructor.image}
                              alt={instructor.name}
                              className={styles.instructorImage}
                            />
                          ) : (
                            <div className={styles.noImage}>No Image</div>
                          )}
                        </td>
                        <td className={styles.instructorName}>{instructor?.name}</td>
                       
                        <td>
                          {formatDate(instructor?.createdAt)}
                        </td>
                        <td>
                          <Dropdown
                            actions={actions}
                            onSelect={(action) => handleAction(action, instructor)}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <NoDataFound />
                  )}
                </tbody>
              </table>
            </div>
            <PagePagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              itemsPerPage={itemsPerPage}
              totalItems={totalItems}
            />
          </>
        )}
      </div>

      {isAddOpen && (
        <AddInstructor
          isOpen={isAddOpen}
          onClose={() => {
            setIsAddOpen(false);
            form.reset();
            setIsEditMode(false);
            setEditingInstructor(null);
          }}
          isEditMode={isEditMode}
          form={form}
          onSubmit={onSubmit}
          handleImageChange={handleImageChange}
          isLoading={isSubmitting}
        />
      )}

      {isDeleteDialogOpen && (
        <DeleteInstructor
          onClose={() => setIsDeleteDialogOpen(false)}
          onDelete={confirmDelete}
          isLoading={isSubmitting}
          name={instructorToDelete?.name}
        />
      )}
    </>
  );
}
