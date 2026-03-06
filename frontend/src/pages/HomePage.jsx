// src/pages/HomePage.jsx
import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import api from '../lib/axios'
import toast from 'react-hot-toast'
import InstructorCard from '../components/InstructorCard.jsx'
import InstructorNotFound from '../components/InstructorNotFound.jsx'

const HomePage = () => {
    const [instructors, setInstructors] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [availabilityFilter, setAvailabilityFilter] = useState('all')
    const [costFilter, setCostFilter] = useState('all')
    const [expFilter, setExpFilter] = useState('all')

    useEffect(() => {
        const fetchInstructors = async () => {
            try {
                const res = await api.get('/instructors')

                const sorted = res.data.sort(
                    (a, b) => b.experienceYears - a.experienceYears
                )

                setInstructors(sorted)
            } catch (error) {
                console.log(error)
                toast.error('Failed to load instructors')
            } finally {
                setLoading(false)
            }
        }

        fetchInstructors()
    }, [])

    const filteredInstructors = instructors.filter((instructor) => {
        const name = instructor.name?.toLowerCase() || ''
        const skill = instructor.skillProvided?.toLowerCase() || ''
        const query = search.toLowerCase()

        const matchesSearch =
            query === '' ||
            name.includes(query) ||
            skill.includes(query)
        let matchesAvailability = true
        if (availabilityFilter === 'weekdays') {
            matchesAvailability =
                instructor.availability === 'Weekdays' ||
                instructor.availability === 'Both'
        } else if (availabilityFilter === 'weekends') {
            matchesAvailability =
                instructor.availability === 'Weekends' ||
                instructor.availability === 'Both'
        }
        let matchesCost = true
        const cost = Number(instructor.cost)

        if (costFilter === '0-500') {
            matchesCost = cost <= 500
        } else if (costFilter === '500-1000') {
            matchesCost = cost > 500 && cost <= 1000
        } else if (costFilter === '1000+') {
            matchesCost = cost > 1000
        }
        let matchesExp = true
        const exp = Number(instructor.experienceYears)

        if (expFilter === '<=5') matchesExp = exp <= 5
        else if (expFilter === '<=10') matchesExp = exp <= 10
        else if (expFilter === '<=15') matchesExp = exp <= 15
        else if (expFilter === '15+') matchesExp = exp > 15

        return (
            matchesSearch &&
            matchesAvailability &&
            matchesCost &&
            matchesExp
        )
    })

    return (
        <div className='min-h-screen'>
            <Navbar />

            <div className='max-w-7xl mx-auto p-4 mt-6'>
                <div className="flex flex-wrap items-center gap-3 mb-6">
                    <input
                        type="text"
                        placeholder="Search by name or skill..."
                        className="input input-bordered rounded-xl w-full max-w-sm"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <div className="flex gap-2">
                        <button
            className={`btn btn-primary rounded-xl ${availabilityFilter === "all" ? "btn-active" : ""}`}
            onClick={() => setAvailabilityFilter("all")}
        >
            All
        </button>
        <button
            className={`btn btn-primary rounded-xl ${availabilityFilter === "weekdays" ? "btn-active" : ""}`}
            onClick={() => setAvailabilityFilter("weekdays")}
        >
            Weekdays
        </button>
        <button
            className={`btn btn-primary rounded-xl  tabIndex={0} ${availabilityFilter === "weekends" ? "btn-active" : ""}`}
            onClick={() => setAvailabilityFilter("weekends")}
        >
            Weekends
        </button></div>
                    <div className="dropdown">
                        <label tabIndex={0} className="btn rounded-xl">
                            Experience
                        </label>

                        <ul
                            tabIndex={0}
                            className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52"
                        >
                            <li><a onClick={() => setExpFilter('all')}>All</a></li>
                            <li><a onClick={() => setExpFilter('<=5')}>≤ 5 years</a></li>
                            <li><a onClick={() => setExpFilter('<=10')}>≤ 10 years</a></li>
                            <li><a onClick={() => setExpFilter('<=15')}>≤ 15 years</a></li>
                            <li><a onClick={() => setExpFilter('15+')}>+ 15 years</a></li>
                        </ul>
                    </div>
                    <div className="dropdown">
                        <label tabIndex={0} className="btn rounded-xl">
                            Cost
                        </label>

                        <ul
                            tabIndex={0}
                            className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52"
                        >
                            <li><a onClick={() => setCostFilter('all')}>All</a></li>
                            <li><a onClick={() => setCostFilter('0-500')}>0 – 500</a></li>
                            <li><a onClick={() => setCostFilter('500-1000')}>500 – 1000</a></li>
                            <li><a onClick={() => setCostFilter('1000+')}>1000+</a></li>
                        </ul>
                    </div>

                </div>
                {loading && (
                    <div className='text-center text-primary py-10'>
                        Loading instructors ...
                    </div>
                )}

                {!loading && instructors.length === 0 && <InstructorNotFound />}

                {!loading && instructors.length > 0 && (
                    <>
                        {filteredInstructors.length === 0 && (
                            <div className='text-center py-10 text-base-content/70'>
                                No instructors match your filters.
                            </div>
                        )}

                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                            {filteredInstructors.map((instructor) => (
                                <InstructorCard
                                    key={instructor._id}
                                    instructor={instructor}
                                    setInstructors={setInstructors}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default HomePage