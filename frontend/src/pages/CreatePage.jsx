import api from '../lib/axios';
import { ArrowLeftIcon } from 'lucide-react';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router';

const CreatePage = () => {

  const [name, setName] = useState('');
  const [emailId, setEmailId] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [skillProvided, setSkillProvided] = useState('');
  const [availability, setAvailability] = useState('Both');
  const [experienceYears, setExperienceYears] = useState('');
  const [cost, setCost] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {

      await api.post('/instructors', {
        name,
        emailId,
        mobileNumber,
        skillProvided,
        availability,
        experienceYears: Number(experienceYears),
        cost: Number(cost),
        description
      })

      toast.success('Instructor Created Successfully!')
      navigate('/')

    } catch (error) {

      console.log('Error Creating Instructor', error)
      toast.error('Failed to Create Instructor')

    } finally {

      setLoading(false)

    }
  }

  return (

    <div className="min-h-screen bg-base-200 flex items-center justify-center p-6">

      <div className="w-full max-w-5xl">

        <Link to={'/'} className='btn btn-ghost mb-6'>
          <ArrowLeftIcon className='size-5' />
          Back to Instructors
        </Link>

        <div className="card bg-base-100 shadow-xl border border-base-300">

          <div className="card-body">

            <h2 className="text-3xl font-bold mb-2">
              Create New Instructor
            </h2>

            <p className="text-base-content/60 mb-6">
              Fill in the details to add a new instructor
            </p>

            <form onSubmit={handleSubmit}>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Name</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. John Doe"
                    className="input input-bordered w-full"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Email ID</span>
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. john@email.com"
                    className="input input-bordered w-full"
                    value={emailId}
                    onChange={(e)=>setEmailId(e.target.value)}
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Mobile Number</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 9876543210"
                    className="input input-bordered w-full"
                    value={mobileNumber}
                    onChange={(e)=>setMobileNumber(e.target.value)}
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Skill Provided</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. React, Java"
                    className="input input-bordered w-full"
                    value={skillProvided}
                    onChange={(e)=>setSkillProvided(e.target.value)}
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Availability</span>
                  </label>
                  <select
                    className="select select-bordered w-full"
                    value={availability}
                    onChange={(e)=>setAvailability(e.target.value)}
                  >
                    <option value="Weekdays">Weekdays</option>
                    <option value="Weekends">Weekends</option>
                    
                  </select>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Experience Years</span>
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 5"
                    className="input input-bordered w-full"
                    value={experienceYears}
                    onChange={(e)=>setExperienceYears(e.target.value)}
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Cost per Hour</span>
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 500"
                    className="input input-bordered w-full"
                    value={cost}
                    onChange={(e)=>setCost(e.target.value)}
                    required
                  />
                </div>

              </div>
              <div className="form-control mt-6">
                <label className="label">
                  <span className="label-text">Description</span>
                </label>
                <textarea
                  className="textarea textarea-bordered h-28 w-half"
                  placeholder="Write about instructor..."
                  value={description}
                  onChange={(e)=>setDescription(e.target.value)}
                  required
                />
              </div>

              <div className="card-actions justify-end mt-8">
                <button
                  type="submit"
                  className="btn btn-primary px-10"
                  disabled={loading}
                >
                  {loading ? "Creating..." : "Create Instructor"}
                </button>
              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  )
}

export default CreatePage