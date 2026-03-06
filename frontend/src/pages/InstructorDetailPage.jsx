import React from "react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { LoaderIcon, Trash2Icon, ArrowLeftIcon } from "lucide-react";

const InstructorDetailPage = () => {
  const [instructor, setInstructor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchInstructor = async () => {
      try {
        const res = await api.get(`/instructors/${id}`);
        setInstructor(res.data);
      } catch (error) {
        console.error("Error fetching instructor", error);
        toast.error("Failed to fetch instructor");
      } finally {
        setLoading(false);
      }
    };
    fetchInstructor();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this instructor?")) return;

    try {
      await api.delete(`/instructors/${id}`);
      toast.success("Instructor deleted successfully");
      navigate("/");
    } catch (error) {
      console.error("Error deleting instructor", error);
      toast.error("Failed to delete instructor");
    }
  };

  const handleSave = async () => {
    if (!instructor.name.trim() || !instructor.emailId.trim()) {
      toast.error("Please add name and email");
      return;
    }

    setSaving(true);

    try {
      await api.put(`/instructors/${id}`, {
        name: instructor.name,
        emailId: instructor.emailId,
        mobileNumber: instructor.mobileNumber,
        skillProvided: instructor.skillProvided,
        availability: instructor.availability,
        experienceYears: Number(instructor.experienceYears),
        cost: Number(instructor.cost),
        description: instructor.description
      });

      toast.success("Instructor updated successfully");
      navigate("/");
    } catch (error) {
      console.error("Error updating instructor", error);
      toast.error("Failed to update instructor");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="h-5 w-5" />
              Back to Instructors
            </Link>

            <button onClick={handleDelete} className="btn btn-error btn-outline">
              <Trash2Icon className="h-5 w-5" />
              Delete Instructor
            </button>
          </div>
          <div className="card bg-base-100 shadow-lg">
            <div className="card-body">
              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Name</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered"
                    value={instructor.name}
                    onChange={(e) =>
                      setInstructor({ ...instructor, name: e.target.value })
                    }
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Email</span>
                  </label>
                  <input
                    type="email"
                    className="input input-bordered"
                    value={instructor.emailId}
                    onChange={(e) =>
                      setInstructor({ ...instructor, emailId: e.target.value })
                    }
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Mobile Number</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered"
                    value={instructor.mobileNumber}
                    onChange={(e) =>
                      setInstructor({
                        ...instructor,
                        mobileNumber: e.target.value
                      })
                    }
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Skill Provided</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered"
                    value={instructor.skillProvided}
                    onChange={(e) =>
                      setInstructor({
                        ...instructor,
                        skillProvided: e.target.value
                      })
                    }
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Availability</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered"
                    value={instructor.availability}
                    onChange={(e) =>
                      setInstructor({
                        ...instructor,
                        availability: e.target.value
                      })
                    }
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Experience (Years)</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered"
                    value={instructor.experienceYears}
                    onChange={(e) =>
                      setInstructor({
                        ...instructor,
                        experienceYears: e.target.value
                      })
                    }
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Cost Per Hour</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered"
                    value={instructor.cost}
                    onChange={(e) =>
                      setInstructor({
                        ...instructor,
                        cost: e.target.value
                      })
                    }
                  />
                </div>
                <div className="form-control col-span-2">
                  <label className="label">
                    <span className="label-text">Description</span>
                  </label>
                <textarea
                 className="textarea textarea-bordered h-24"
                 placeholder="Instructor description"
                 value={instructor.description}
                 onChange={(e) =>
                 setInstructor({
                  ...instructor,
                  description: e.target.value
                  })
                  }
               ></textarea>
              </div>
              </div>
              <div className="card-actions justify-end mt-6">
                <button
                  className="btn btn-primary"
                  disabled={saving}
                  onClick={handleSave}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default InstructorDetailPage;