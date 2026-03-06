// src/components/InstructorCard.jsx
import { Link, useLocation } from "react-router";
import { UserCircle, Brain, Mail, Phone, DollarSign, Edit2, Trash2 } from "lucide-react";
import { formatDate } from "../lib/utils";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { useState } from "react";

const InstructorCard = ({ instructor, setInstructors }) => {
    const [showModal, setShowModal] = useState(false);
    const location = useLocation();

    const isActive = location.pathname === `/instructor/${instructor._id}`;

    const handleDelete = async () => {
        try {
            await api.delete(`/instructors/${instructor._id}`);
            setInstructors((prev) => prev.filter((b) => b._id !== instructor._id));
            toast.success("Instructor deleted successfully");
        } catch {
            toast.error("Failed to delete instructor");
        } finally {
            setShowModal(false);
        }
    };

    return (
        <>
            <Link
                to={`/instructor/${instructor._id}`}
                className={`relative block rounded-xl bg-base-100 p-4 border transition-all duration-200 
                    ${isActive ? "border-primary shadow-lg" : "border-base-300"} 
                    hover:border-primary hover:shadow-xl`}
            >
                <div className="flex justify-between items-start mb-3">
                    <p className="text-xs text-base-content/60 truncate font-mono">
                        {instructor._id}
                    </p>
                    <span className="badge badge-secondary text-xs">
                        {instructor.experienceYears} yrs
                    </span>
                </div>

                <div className="space-y-3 text-base-content">
                    <div className="flex items-center gap-2">
                        <UserCircle className="size-5 text-primary flex-shrink-0" />
                        <p className="font-medium text-base-content line-clamp-1">
                            {instructor.name}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Brain className="size-5 text-primary flex-shrink-0" />
                        <p className="text-sm text-base-content line-clamp-1">
                            {instructor.skillProvided}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Mail className="size-5 text-primary flex-shrink-0" />
                        <p className="text-sm text-base-content line-clamp-1">
                            {instructor.emailId}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Phone className="size-5 text-primary flex-shrink-0" />
                        <p className="text-sm text-base-content line-clamp-1">
                            {instructor.mobileNumber}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <DollarSign className="size-5 text-primary flex-shrink-0" />
                        <p className="text-sm text-base-content font-medium">
                            ${instructor.cost}/hr
                        </p>
                    </div>
                    <p className="text-sm text-base-content/80 line-clamp-2">
                        {instructor.description}
                    </p>
                </div>
                <div className="mt-5 flex justify-between items-center pt-3 border-t border-base-300">
                    <span className="text-xs text-base-content/60">
                        {formatDate(new Date(instructor.createdAt))}
                    </span>

                    <div className="flex items-center gap-4">
                        <div className="tooltip tooltip-warning" data-tip="Edit instructor">
                            <Edit2 className="size-5 text-warning hover:scale-110 transition cursor-pointer" />
                        </div>

                        <div className="tooltip tooltip-error" data-tip="Delete instructor">
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    setShowModal(true);
                                }}
                                className="text-error hover:scale-110 transition cursor-pointer"
                            >
                                <Trash2 className="size-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </Link>
            {showModal && (
                <dialog className="modal modal-open">
                    <div className="modal-box">
                        <h3 className="font-bold text-lg text-error flex items-center gap-2">
                            <Trash2 className="size-5" /> Delete Instructor
                        </h3>
                        <p className="py-4 text-base-content/80">
                            Are you sure you want to delete
                            <span className="font-semibold text-base-content">
                                {" "}
                                "{instructor.username}"
                            </span>
                            ?<br />
                            This action cannot be undone.
                        </p>

                        <div className="modal-action">
                            <button className="btn btn-ghost" onClick={() => setShowModal(false)}>
                                Cancel
                            </button>
                            <button
                                className="btn btn-error flex items-center gap-2"
                                onClick={handleDelete}
                            >
                                <Trash2 className="size-4" /> Delete
                            </button>
                        </div>
                    </div>
                </dialog>
            )}
        </>
    );
};

export default InstructorCard;